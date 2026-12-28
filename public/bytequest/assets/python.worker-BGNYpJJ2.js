const e=new URL(`pyodide/`,self.name),t=(async()=>{let{loadPyodide:t}=await import(
/* @vite-ignore */
new URL(`pyodide.mjs`,e).href),n=await t({indexURL:e.href});return n.runPython(`"""Runs one program at a time as if each had its own Python."""
import asyncio
import builtins
import io
import sys
import time
import traceback
import types

LIMIT = 64 * 1024


class TooMuchOutput(BaseException):
    pass


class Screen(io.TextIOBase):
    def __init__(self):
        self.parts, self.size = [], 0

    def writable(self):
        return True

    def write(self, text):
        self.parts.append(text)
        self.size += len(text)
        if self.size > LIMIT:
            raise TooMuchOutput
        return len(text)

    def text(self):
        return "".join(self.parts)[:LIMIT]


class Clock:
    """Stands in for the network selector of asyncio: there is nothing to wait for but time."""

    def select(self, timeout):
        if timeout is None:
            raise RuntimeError("Todas las tareas esperan algo que nunca llega")
        if timeout > 0:
            time.sleep(timeout)
        return []


class Loop(asyncio.BaseEventLoop):
    def __init__(self):
        super().__init__()
        self._selector = Clock()

    def _process_events(self, events):
        pass

    def _write_to_self(self):
        pass

    def run_in_executor(self, executor, func, *args):
        future = self.create_future()
        try:
            future.set_result(func(*args))
        except Exception as error:
            future.set_exception(error)
        return future


def run_async(main, *, debug=None, loop_factory=None):
    with asyncio.Runner(debug=debug, loop_factory=Loop) as runner:
        return runner.run(main)


asyncio.run = run_async
STANDARD = set(sys.modules)


def run(source, stdin):
    screen, errors = Screen(), Screen()
    saved = sys.stdin, sys.stdout, sys.stderr, sys.modules.get("__main__"), sys.getrecursionlimit()
    main = types.ModuleType("__main__")
    main.__builtins__ = builtins
    sys.modules["__main__"] = main
    sys.stdin, sys.stdout, sys.stderr = io.StringIO(stdin), screen, errors
    running = asyncio._get_running_loop()
    asyncio._set_running_loop(None)
    code, truncated = 0, False
    try:
        exec(compile(source, "solution.py", "exec"), main.__dict__)
    except SystemExit as stop:
        if stop.code is not None and stop.code != 0:
            code = stop.code if isinstance(stop.code, int) else 1
            if not isinstance(stop.code, int):
                errors.parts.append(str(stop.code))
    except TooMuchOutput:
        code, truncated = 1, True
    except BaseException as error:
        code = 1
        frames = error.__traceback__
        while frames and frames.tb_frame.f_code.co_filename != "solution.py":
            frames = frames.tb_next
        errors.parts.append("".join(traceback.format_exception(type(error), error, frames)))
    finally:
        asyncio._set_running_loop(running)
        sys.stdin, sys.stdout, sys.stderr = saved[:3]
        sys.modules["__main__"] = saved[3]
        sys.setrecursionlimit(saved[4])
        for name in set(sys.modules) - STANDARD:
            if getattr(sys.modules[name], "__file__", None) is None:
                del sys.modules[name]
    return screen.text(), errors.text(), code, truncated
`),n.globals.get(`run`)})();t.then(()=>postMessage({ready:!0}),e=>postMessage({failed:String(e)})),onmessage=async({data:e})=>{let n=(await t)(e.source,e.stdin),[r,i,a,o]=n.toJs();n.destroy(),postMessage({run:{stdout:r,stderr:i,exitCode:a,truncated:o}})};