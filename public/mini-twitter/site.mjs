/** Answers requests with the PHP files of the project, as a web server would. The same code runs in the browser and in the tests. */

const SITE = '/site', DATA = '/data'
const quoted = value => `json_decode(base64_decode('${btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(value))))}'), true)`

/** This build of PHP closes the request at `exit`, before its headers can be read. Leaving with an exception does the same and lets us ask. */
const leaves = code => code.replace(/\bexit\s*\(/g, 'throw new Leave(')

export class Site {
  /** `files` has the text of each file of the project by its path. `kept` is what `keep` gave another day. */
  static async open(php, files, kept) {
    const site = new Site()
    site.php = php
    site.files = files
    site.cookies = kept?.cookies ?? {}
    site.said = []
    site.line = Promise.resolve()
    php.addEventListener('output', e => site.said.push(...e.detail))
    php.addEventListener('error', e => console.error(e.detail.join('')))
    await php.binary
    for (const dir of [SITE, `${SITE}/config`, DATA, `${DATA}/sessions`]) await php.mkdir(dir).catch(() => {})
    for (const [path, text] of Object.entries(files)) if (path.endsWith('.php') && !path.startsWith('demo/')) await php.writeFile(`${SITE}/${path}`, new TextEncoder().encode(leaves(text)))
    if (kept) for (const [path, bytes] of Object.entries(kept.data)) await php.writeFile(`${DATA}/${path}`, bytes)
    else await site.run(files['demo/setup.php'].replace(/^<\?php\s+declare\(strict_types=1\);/, ''))
    return site
  }

  async run(code) {
    await this.php.refresh()
    this.said = []
    const result = await this.php.run(`<?php ${code}`)
    return { result, said: this.said.join('') }
  }

  /** One at a time: there is only one PHP. */
  request(request) {
    return (this.line = this.line.catch(() => {}).then(() => this.answer(request)))
  }

  async answer({ method = 'GET', path, query = '', body = '' }) {
    if (!this.files[path] || !path.endsWith('.php') || /^(config|demo)\//.test(path)) return { status: 404, headers: {}, body: 'Not found' }
    const { said } = await this.run(`
      ob_start();
      ini_set('session.save_path', '${DATA}/sessions');
      ini_set('session.use_cookies', '1');
      ini_set('display_errors', '1');
      parse_str(${quoted(query)}, $_GET);
      parse_str(${quoted(method === 'POST' ? body : '')}, $_POST);
      $_COOKIE = ${quoted(this.cookies)};
      $_REQUEST = $_GET + $_POST;
      $_SERVER = ['REQUEST_METHOD' => ${quoted(method)}, 'SCRIPT_NAME' => '/' . ${quoted(path)}, 'REQUEST_URI' => '/' . ${quoted(path)}, 'QUERY_STRING' => ${quoted(query)}] + $_SERVER;
      chdir('${SITE}');
      final class Leave extends Exception {}
      try { require '${SITE}/' . ${quoted(path)}; } catch (Leave $e) { echo $e->getMessage(); }
      $page = ob_get_clean();
      chdir('/'); // the next request looks for its extensions from here
      if (session_status() === PHP_SESSION_ACTIVE) session_write_close();
      echo json_encode(['status' => http_response_code() ?: 200, 'headers' => headers_list(), 'session' => session_id(), 'page' => base64_encode($page)]);
    `)
    if (!said.startsWith('{"status"')) throw new Error(`PHP said: ${said.slice(0, 600)}`)
    const about = JSON.parse(said)
    const headers = {}
    for (const line of about.headers) {
      const at = line.indexOf(':'), name = line.slice(0, at).toLowerCase()
      if (name !== 'set-cookie') headers[name] = line.slice(at + 1).trim()
    }
    if (about.session) this.cookies = { PHPSESSID: about.session }
    return { status: headers.location && about.status === 200 ? 302 : about.status, headers, body: new TextDecoder().decode(Uint8Array.from(atob(about.page), c => c.charCodeAt(0))) }
  }

  /** The database and the sessions, to go on another day. */
  async keep() {
    const data = {}
    data['site.db'] = await this.php.readFile(`${DATA}/site.db`)
    const id = this.cookies.PHPSESSID
    if (id) data[`sessions/sess_${id}`] = await this.php.readFile(`${DATA}/sessions/sess_${id}`).catch(() => new Uint8Array())
    return { cookies: this.cookies, data }
  }
}
