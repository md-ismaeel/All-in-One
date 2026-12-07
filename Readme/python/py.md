# Python Mastery Guide: From MERN Developer to Python Backend Engineer

> A structured, long-term learning repository for experienced JavaScript/Node.js developers moving to Python backend engineering.

![Python](https://img.shields.io/badge/Python-3.12+-blue?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.110+-009688?logo=fastapi&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?logo=postgresql&logoColor=white)
![Status](https://img.shields.io/badge/status-in%20progress-orange)

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Python Fundamentals](#2-python-fundamentals)
3. [Intermediate Python](#3-intermediate-python)
4. [Object-Oriented Programming](#4-object-oriented-programming)
5. [Advanced Python](#5-advanced-python)
6. [Python Backend Development (FastAPI)](#6-python-backend-development-fastapi)
7. [Database Integration](#7-database-integration)
8. [Professional Backend Engineering](#8-professional-backend-engineering)
9. [DevOps and Deployment](#9-devops-and-deployment)
10. [Real-World Projects](#10-real-world-projects)
11. [Repository Structure](#11-repository-structure)
12. [Master Progress Checklist](#12-master-progress-checklist)
13. [Resources](#13-resources)

---

## 1. Introduction

### Learning Objectives

By the end of this guide you will be able to:

- Write idiomatic, "Pythonic" code instead of "JavaScript written in Python".
- Build production-grade REST APIs with **FastAPI**, **Pydantic**, and **SQLAlchemy**.
- Integrate PostgreSQL, MongoDB, and Redis.
- Apply clean architecture, testing, logging, and security practices.
- Containerize, deploy, and automate Python services on AWS with CI/CD.
- Pass Python backend interviews confidently.

### Prerequisites

You already know these, so we skip the basics and map concepts instead:

| Your Skill | How It Transfers |
|---|---|
| JavaScript (ES6+) | Syntax mapping, closures, async model, destructuring to unpacking |
| Node.js / Express | FastAPI routing, middleware, dependency injection |
| MongoDB | PyMongo / Motor |
| PostgreSQL | SQLAlchemy + Alembic |
| REST + JWT | Same concepts, new libraries |
| npm / package.json | pip / venv / `pyproject.toml` |

### How to Use This Repository

1. Work through sections **in order**. Each builds on the previous.
2. For each topic folder: read its `README.md`, run the examples, solve the exercises **before** looking at solutions, then build the mini project.
3. Tick the checkbox (`- [x]`) when you can explain the topic **and** code it without help.
4. Commit after every topic. Your Git history becomes your learning log.
5. Revisit the interview questions at the end of each phase every 2 weeks (spaced repetition).

### Python Learning Roadmap

```
Phase 1  Fundamentals          (Weeks 1-2)   syntax, data structures, functions
Phase 2  Intermediate          (Weeks 3-4)   files, generators, decorators, venvs
Phase 3  OOP                   (Weeks 5-6)   classes, dunder methods, dataclasses
Phase 4  Advanced              (Weeks 7-9)   typing, asyncio, GIL, concurrency
Phase 5  FastAPI               (Weeks 10-12) APIs, Pydantic, auth, WebSockets
Phase 6  Databases             (Weeks 13-15) SQLAlchemy, Alembic, Mongo, Redis
Phase 7  Engineering           (Weeks 16-18) architecture, testing, logging
Phase 8  DevOps                (Weeks 19-21) Docker, AWS, CI/CD
Phase 9  Capstone Projects     (Weeks 22-26) SaaS and e-commerce backends
```

### Level Legend

| Badge | Meaning |
|---|---|
| 🟢 **Beginner** | Core syntax and daily-use features |
| 🟡 **Intermediate** | Patterns you will use in real projects |
| 🔴 **Advanced** | Internals, performance, and architecture |

---

## 2. Python Fundamentals

📁 `01-python-fundamentals/` and `05-modules-and-packages/`

### 🟢 Beginner

- [ ] Installation and environment setup (pyenv, Python 3.12+, VS Code/PyCharm)
- [ ] Variables and data types
- [ ] Strings and operators
- [ ] Conditional statements
- [ ] Loops
- [ ] Lists, tuples, sets, and dictionaries
- [ ] Functions

### 🟡 Intermediate

- [ ] Lambda functions
- [ ] Comprehensions
- [ ] Exception handling
- [ ] Modules and packages

### 🔴 Advanced

- [ ] Mutable default argument pitfall
- [ ] Shallow vs deep copy
- [ ] `__name__ == "__main__"` and import system internals

### Environment Setup

```bash
# Install Python version manager (like nvm)
curl https://pyenv.run | bash
pyenv install 3.12
pyenv global 3.12

python --version
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
```

### JavaScript vs Python: Core Syntax

| Concept | JavaScript | Python |
|---|---|---|
| Variable | `const x = 5;` | `x = 5` (no keyword) |
| Constant | `const` | `MAX = 5` (convention only) |
| Null | `null` / `undefined` | `None` |
| Boolean | `true` / `false` | `True` / `False` |
| Equality | `===` | `==` (value), `is` (identity) |
| Logical ops | `&&`, `\|\|`, `!` | `and`, `or`, `not` |
| Template string | `` `Hi ${name}` `` | `f"Hi {name}"` |
| Block | `{ }` | Indentation (4 spaces) |
| Print | `console.log(x)` | `print(x)` |
| Type check | `typeof x` | `type(x)`, `isinstance(x, int)` |
| Ternary | `a ? b : c` | `b if a else c` |
| Falsy values | `0, "", null, undefined, NaN` | `0, "", None, [], {}, set()` (empty containers are falsy) |

### Data Structures Mapping

| JavaScript | Python | Notes |
|---|---|---|
| `Array` | `list` | `append`, `pop`, slicing `a[1:3]` |
| `Object` / `Map` | `dict` | Keys can be any hashable type |
| `Set` | `set` | `{1, 2, 3}` |
| (no equivalent) | `tuple` | Immutable, hashable, used for fixed records |
| `arr.map(fn)` | `[fn(x) for x in arr]` | List comprehension |
| `arr.filter(fn)` | `[x for x in arr if cond]` | |
| `arr.reduce(fn)` | `functools.reduce` or `sum()` | |
| `{...a, ...b}` | `{**a, **b}` or `a \| b` | Dict merge |
| `[...a, ...b]` | `[*a, *b]` | List unpack |
| `const {a, b} = obj` | `a, b = obj["a"], obj["b"]` | Tuple unpacking: `a, b = (1, 2)` |

### Code Examples

```python
# Strings
name = "Ada"
print(f"Hello, {name.upper()}!")
print("a,b,c".split(","))          # ['a', 'b', 'c']
print("-".join(["x", "y"]))        # x-y
print("hello"[::-1])               # olleh (slicing with step)

# Collections
nums = [1, 2, 3, 4, 5]
user = {"id": 1, "name": "Ada"}
unique = {1, 2, 2, 3}              # {1, 2, 3}
point = (10, 20)                   # tuple

# Control flow
for i, n in enumerate(nums):       # like arr.forEach((n, i) => ...)
    if n % 2 == 0:
        continue
    print(i, n)

for key, value in user.items():    # like Object.entries
    print(key, value)

# match (Python 3.10+): like switch, but with pattern matching
def status(code: int) -> str:
    match code:
        case 200: return "OK"
        case 404: return "Not Found"
        case _:   return "Unknown"

# Functions
def greet(name: str, greeting: str = "Hello") -> str:
    return f"{greeting}, {name}"

greet("Ada", greeting="Hi")        # keyword arguments

# Lambda and comprehensions
square = lambda x: x * x
squares = [n * n for n in range(10) if n % 2 == 0]
index = {u["id"]: u for u in [user]}                 # dict comprehension
unique_lengths = {len(w) for w in ["a", "bb", "cc"]} # set comprehension

# Exceptions: try/except/else/finally
try:
    value = int("abc")
except ValueError as e:
    print(f"Bad input: {e}")
else:
    print("Parsed")
finally:
    print("Always runs")

class InsufficientFundsError(Exception):
    pass
```

### Modules and Packages (vs Node.js)

| Node.js | Python |
|---|---|
| `require()` / `import` | `import module` / `from module import name` |
| `module.exports` | Everything at module top-level is exportable; use `__all__` |
| `index.js` | `__init__.py` |
| `node_modules/` | `.venv/lib/python3.x/site-packages/` |
| `package.json` | `pyproject.toml` / `requirements.txt` |

### Practical Tasks

- [ ] Write a script that reads numbers from the CLI (`sys.argv`) and prints stats.
- [ ] Build a word-frequency counter using `dict` and `collections.Counter`.
- [ ] Implement FizzBuzz three ways: loop, comprehension, `match`.
- [ ] Create a package `utils/` with `strings.py` and `math_ops.py` and import them.

### Real-World Backend Use Cases

- Data cleaning scripts for migration jobs.
- Parsing and validating webhook payloads.
- Custom exceptions mapped to HTTP error responses.

### Interview Questions

1. What is the difference between a list and a tuple? When would you use each?
2. Why are mutable default arguments dangerous? Show an example.
3. Explain `==` vs `is`.
4. What are truthy and falsy values in Python?
5. How do shallow and deep copies differ?
6. What does `if __name__ == "__main__"` do?
7. What is the difference between `append`, `extend`, and `+=` on lists?

### Official Docs

- [Python Tutorial](https://docs.python.org/3/tutorial/)
- [Built-in Types](https://docs.python.org/3/library/stdtypes.html)
- [Errors and Exceptions](https://docs.python.org/3/tutorial/errors.html)
- [Modules](https://docs.python.org/3/tutorial/modules.html)

### Mini Project: **CLI Task Manager** (see [Projects](#10-real-world-projects))

---

## 3. Intermediate Python

📁 `02-intermediate-python/`

### 🟢 Beginner

- [ ] File handling (`open`, `with`, `pathlib`)
- [ ] JSON and CSV
- [ ] `*args` and `**kwargs`
- [ ] pip and package management

### 🟡 Intermediate

- [ ] Built-in modules (`os`, `sys`, `datetime`, `collections`, `itertools`, `functools`, `re`, `logging`)
- [ ] List and dictionary comprehensions (nested, conditional)
- [ ] Virtual environments (`venv`, `pipx`, `uv`/`poetry`)
- [ ] Closures
- [ ] Iterators and generators

### 🔴 Advanced

- [ ] Decorators (with and without arguments)
- [ ] Generator pipelines and `yield from`
- [ ] `functools.lru_cache`, `partial`, `wraps`

### Code Examples

```python
# File handling and pathlib
from pathlib import Path
import json, csv

path = Path("data") / "users.json"
path.parent.mkdir(exist_ok=True)

with open(path, "w", encoding="utf-8") as f:
    json.dump([{"id": 1, "name": "Ada"}], f, indent=2)

with path.open() as f:
    users = json.load(f)

with open("users.csv", "w", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["id", "name"])
    writer.writeheader()
    writer.writerows(users)

# *args and **kwargs (like rest/spread params)
def log(level, *messages, **context):
    print(level, messages, context)

log("INFO", "started", "ok", user_id=7)

# Closures
def counter():
    count = 0
    def inc():
        nonlocal count             # JS closures need no keyword; Python does for rebinding
        count += 1
        return count
    return inc

# Generators (lazy, memory efficient)
def read_large_file(path):
    with open(path) as f:
        for line in f:
            yield line.strip()

gen = (x * x for x in range(1_000_000))   # generator expression

# Decorators
import functools, time

def timer(fn):
    @functools.wraps(fn)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = fn(*args, **kwargs)
        print(f"{fn.__name__} took {time.perf_counter() - start:.4f}s")
        return result
    return wrapper

@timer
def slow():
    time.sleep(0.2)

# Decorator with arguments (retry pattern)
def retry(times: int):
    def decorator(fn):
        @functools.wraps(fn)
        def wrapper(*args, **kwargs):
            for attempt in range(times):
                try:
                    return fn(*args, **kwargs)
                except Exception:
                    if attempt == times - 1:
                        raise
        return wrapper
    return decorator
```

### Package Management Cheat Sheet

| Task | npm | pip / Python |
|---|---|---|
| Create environment | (per project) | `python -m venv .venv` |
| Install package | `npm i axios` | `pip install httpx` |
| Dev dependency | `npm i -D jest` | `pip install pytest` (use `requirements-dev.txt`) |
| Save deps | `package.json` | `pip freeze > requirements.txt` |
| Install all | `npm install` | `pip install -r requirements.txt` |
| Modern tooling | pnpm / yarn | `uv`, `poetry`, `pipx` |

### JavaScript vs Python

| JavaScript | Python |
|---|---|
| `fs.readFileSync` | `Path.read_text()` |
| `JSON.parse` / `JSON.stringify` | `json.loads` / `json.dumps` |
| Higher-order fn / HOC | Decorators |
| `function*` / `yield` | `def` + `yield` |
| `(...args)` / `{...opts}` | `*args` / `**kwargs` |
| Iterator protocol `[Symbol.iterator]` | `__iter__` / `__next__` |

### Practical Tasks

- [ ] Build a log-file analyzer using generators (constant memory).
- [ ] Write `@timer`, `@retry`, and `@cache` decorators from scratch.
- [ ] Convert a CSV of orders to JSON grouped by customer.
- [ ] Create a custom iterator class that paginates API results.

### Real-World Backend Use Cases

- Decorators for auth checks, rate limiting, and caching.
- Generators for streaming large DB exports.
- `pathlib` + `csv` for batch import jobs.

### Interview Questions

1. What is the difference between an iterator and a generator?
2. How do decorators work internally? Why use `functools.wraps`?
3. What is a closure? What does `nonlocal` do?
4. Explain `*args` and `**kwargs`.
5. Why use `with` for file handling?
6. `venv` vs `virtualenv` vs `poetry` vs `uv`?

### Official Docs

- [Input and Output](https://docs.python.org/3/tutorial/inputoutput.html)
- [`json`](https://docs.python.org/3/library/json.html), [`csv`](https://docs.python.org/3/library/csv.html), [`pathlib`](https://docs.python.org/3/library/pathlib.html)
- [`itertools`](https://docs.python.org/3/library/itertools.html), [`functools`](https://docs.python.org/3/library/functools.html)
- [Virtual Environments](https://docs.python.org/3/tutorial/venv.html)

### Mini Project: **File Automation Tool**

---

## 4. Object-Oriented Programming

📁 `03-oop/`

### 🟢 Beginner

- [ ] Classes and objects
- [ ] Constructors (`__init__`)
- [ ] Inheritance
- [ ] Encapsulation (naming conventions)

### 🟡 Intermediate

- [ ] Polymorphism and duck typing
- [ ] Static and class methods
- [ ] Properties (`@property`)
- [ ] Magic (dunder) methods
- [ ] Dataclasses

### 🔴 Advanced

- [ ] Abstraction (`abc.ABC`, `Protocol`)
- [ ] Composition vs inheritance
- [ ] MRO and `super()`
- [ ] `__slots__`, descriptors, metaclasses (overview)

### Code Examples

```python
from abc import ABC, abstractmethod
from dataclasses import dataclass, field

class Account:
    interest_rate = 0.02                       # class attribute

    def __init__(self, owner: str, balance: float = 0):
        self.owner = owner                     # public
        self._balance = balance                # "protected" (convention)
        self.__pin = "1234"                    # name-mangled

    @property
    def balance(self) -> float:
        return self._balance

    @balance.setter
    def balance(self, value: float):
        if value < 0:
            raise ValueError("Balance cannot be negative")
        self._balance = value

    @classmethod
    def from_dict(cls, data: dict) -> "Account":
        return cls(**data)

    @staticmethod
    def is_valid_owner(name: str) -> bool:
        return bool(name.strip())

    def __repr__(self):                        # debugging, like util.inspect
        return f"Account({self.owner!r}, {self._balance})"

    def __eq__(self, other):
        return isinstance(other, Account) and self.owner == other.owner

# Abstraction
class PaymentGateway(ABC):
    @abstractmethod
    def charge(self, amount: float) -> str: ...

class StripeGateway(PaymentGateway):
    def charge(self, amount: float) -> str:
        return f"Charged {amount} via Stripe"

# Dataclass (like a TypeScript interface + constructor)
@dataclass(frozen=True)
class User:
    id: int
    email: str
    roles: list[str] = field(default_factory=list)

# Composition (preferred)
class EmailService:
    def send(self, to: str, body: str): ...

class UserService:
    def __init__(self, mailer: EmailService):  # dependency injected
        self.mailer = mailer
```

### Common Magic Methods

| Method | Purpose | JS Equivalent |
|---|---|---|
| `__init__` | Constructor | `constructor()` |
| `__str__` / `__repr__` | String forms | `toString()` |
| `__len__` | `len(obj)` | `.length` |
| `__getitem__` | `obj[key]` | Proxy / index access |
| `__iter__` / `__next__` | Iteration | `Symbol.iterator` |
| `__enter__` / `__exit__` | Context manager | `try/finally` |
| `__call__` | Callable object | Function object |
| `__eq__`, `__lt__`, `__hash__` | Comparison | `valueOf()` |

### JavaScript vs Python

| JavaScript | Python |
|---|---|
| `class A extends B` | `class A(B)` |
| `super(...)` | `super().__init__(...)` |
| `#private` | `_protected` / `__mangled` (convention, not enforced) |
| `static method()` | `@staticmethod` / `@classmethod` |
| `get x()` / `set x(v)` | `@property` / `@x.setter` |
| `interface` (TS) | `Protocol` / `ABC` |
| Mixins | Multiple inheritance |
| `this` | `self` (explicit first parameter) |

### Practical Tasks

- [ ] Model a bank system: `Account`, `SavingsAccount`, `Transaction`.
- [ ] Create a `Vector` class with `__add__`, `__mul__`, `__repr__`.
- [ ] Refactor an inheritance hierarchy into composition.
- [ ] Rewrite a plain class as a `@dataclass` and compare boilerplate.

### Real-World Backend Use Cases

- Service and repository classes with injected dependencies.
- Abstract base classes for payment, storage, and notification providers.
- Dataclasses for DTOs and domain entities.

### Interview Questions

1. Explain MRO. How does `super()` work with multiple inheritance?
2. `@staticmethod` vs `@classmethod` vs instance method?
3. What are dunder methods? Name five.
4. How does Python implement encapsulation without private keywords?
5. When should you prefer composition over inheritance?
6. Dataclass vs regular class vs `NamedTuple` vs Pydantic model?
7. What is duck typing?

### Official Docs

- [Classes](https://docs.python.org/3/tutorial/classes.html)
- [Data Model (dunder methods)](https://docs.python.org/3/reference/datamodel.html)
- [`dataclasses`](https://docs.python.org/3/library/dataclasses.html)
- [`abc`](https://docs.python.org/3/library/abc.html)

### Mini Project: **Library Management System** (OOP only, in-memory)

---

## 5. Advanced Python

📁 `04-advanced-python/`

### 🟢 Beginner

- [ ] Type hints (basic: `int`, `str`, `list[int]`, `Optional`)
- [ ] Context managers (`with`)

### 🟡 Intermediate

- [ ] Advanced type hints (`TypedDict`, `Protocol`, `Generic`, `Literal`)
- [ ] Advanced decorators (class decorators, stacking, parameterized)
- [ ] Memory management and reference counting
- [ ] Garbage collection
- [ ] Performance optimization basics (profiling, data structure choice)

### 🔴 Advanced

- [ ] GIL (Global Interpreter Lock)
- [ ] Multithreading
- [ ] Multiprocessing
- [ ] Asyncio
- [ ] Async/await
- [ ] Performance optimization (`cProfile`, `lru_cache`, `__slots__`, C extensions)

### Code Examples

```python
# Type hints + mypy
from typing import Optional, TypedDict, Protocol, Generic, TypeVar

T = TypeVar("T")

class UserDict(TypedDict):
    id: int
    email: str

def find_user(user_id: int) -> Optional[UserDict]: ...   # or UserDict | None

class Repository(Protocol):
    def get(self, id: int) -> dict: ...

class Box(Generic[T]):
    def __init__(self, item: T):
        self.item = item

# Context managers
from contextlib import contextmanager

class DBConnection:
    def __enter__(self):
        print("open"); return self
    def __exit__(self, exc_type, exc, tb):
        print("close"); return False       # False = don't swallow exceptions

@contextmanager
def timed(label: str):
    import time
    start = time.perf_counter()
    try:
        yield
    finally:
        print(f"{label}: {time.perf_counter() - start:.3f}s")

# Memory management
import sys, gc
a = [1, 2, 3]
print(sys.getrefcount(a))                  # reference count
gc.collect()                               # cycle collector (generational)
```

```python
# Concurrency: choose the right tool
import asyncio, httpx
from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor

# I/O-bound: asyncio (like Node's event loop)
async def fetch(client: httpx.AsyncClient, url: str) -> int:
    r = await client.get(url)
    return r.status_code

async def main():
    urls = ["https://example.com"] * 10
    async with httpx.AsyncClient() as client:
        results = await asyncio.gather(*(fetch(client, u) for u in urls))
    print(results)

asyncio.run(main())

# I/O-bound (legacy/blocking libs): threads
with ThreadPoolExecutor(max_workers=8) as pool:
    list(pool.map(lambda u: u, ["a", "b"]))

# CPU-bound: processes (bypasses the GIL)
def heavy(n: int) -> int:
    return sum(i * i for i in range(n))

if __name__ == "__main__":
    with ProcessPoolExecutor() as pool:
        print(list(pool.map(heavy, [10**6] * 4)))
```

### Concurrency Decision Table

| Workload | Best Tool | Why |
|---|---|---|
| Many network/DB calls | `asyncio` | Single thread, cooperative, scales to thousands |
| Blocking I/O libraries | `ThreadPoolExecutor` | GIL released during I/O |
| CPU-heavy computation | `multiprocessing` | Separate interpreters, true parallelism |
| Mixed | `asyncio` + `run_in_executor` | Offload blocking work |

### Understanding the GIL

- CPython allows **one thread to execute Python bytecode at a time**.
- Threads still help for I/O-bound work (lock is released while waiting).
- For CPU-bound parallelism use `multiprocessing`, native extensions (NumPy), or a different runtime. Python 3.13 introduced an experimental free-threaded build.

### JavaScript vs Python

| JavaScript | Python |
|---|---|
| Single-threaded event loop (default) | `asyncio` event loop (opt-in) |
| `async function` / `await` | `async def` / `await` |
| `Promise.all` | `asyncio.gather` |
| `Promise.race` | `asyncio.wait(..., return_when=FIRST_COMPLETED)` |
| Worker Threads | `threading` / `multiprocessing` |
| `setTimeout` | `asyncio.sleep` |
| V8 GC (mark-and-sweep) | Reference counting + cyclic GC |
| TypeScript | Type hints + mypy/pyright |

> ⚠️ **Key difference:** in Node, everything is async by default. In Python, calling a blocking function (`requests.get`, `time.sleep`) inside `async def` **blocks the whole event loop**. Use async libraries (`httpx`, `asyncpg`, `motor`).

### Practical Tasks

- [ ] Add full type hints to an earlier project and fix all `mypy --strict` errors.
- [ ] Write a context manager for DB transactions and one for timing.
- [ ] Download 100 URLs sequentially, with threads, and with asyncio; compare timings.
- [ ] Parallelize a CPU-bound task with `multiprocessing` and measure speedup.
- [ ] Profile a slow function with `cProfile` and optimize it.

### Real-World Backend Use Cases

- Async DB and HTTP clients in FastAPI endpoints.
- Process pools for PDF/image generation or report crunching.
- Context managers for DB sessions, locks, and temp resources.

### Interview Questions

1. What is the GIL and why does it exist? How do you work around it?
2. Threading vs multiprocessing vs asyncio: when do you use each?
3. How does Python manage memory? What are reference counting and cyclic GC?
4. What happens if you call a blocking function inside `async def`?
5. Explain `__enter__`/`__exit__` and how `@contextmanager` works.
6. What are `Protocol` and structural typing?
7. How would you profile and optimize a slow Python service?

### Official Docs

- [`typing`](https://docs.python.org/3/library/typing.html)
- [`asyncio`](https://docs.python.org/3/library/asyncio.html)
- [`threading`](https://docs.python.org/3/library/threading.html), [`multiprocessing`](https://docs.python.org/3/library/multiprocessing.html)
- [`gc`](https://docs.python.org/3/library/gc.html)
- [The Python Profilers](https://docs.python.org/3/library/profile.html)

### Mini Project: **Async Web Scraper / Concurrent URL Health Checker**

---

## 6. Python Backend Development (FastAPI)

📁 `06-fastapi/`

### 🟢 Beginner

- [ ] FastAPI setup, Uvicorn, auto docs (`/docs`)
- [ ] Routing and HTTP methods
- [ ] Path, query, and body parameters
- [ ] Request and response validation
- [ ] Pydantic models

### 🟡 Intermediate

- [ ] Middleware (CORS, logging, timing)
- [ ] Dependency injection (`Depends`)
- [ ] Authentication and authorization
- [ ] JWT
- [ ] REST API architecture (routers, versioning, pagination)
- [ ] Background tasks

### 🔴 Advanced

- [ ] OAuth2 (password flow, scopes, social login concepts)
- [ ] WebSockets
- [ ] Lifespan events, custom exception handlers
- [ ] Rate limiting, file uploads, streaming responses

### Express to FastAPI Mapping

| Express.js | FastAPI |
|---|---|
| `app.get("/users/:id", handler)` | `@app.get("/users/{id}")` |
| `express.Router()` | `APIRouter()` |
| `app.use(middleware)` | `@app.middleware("http")` / `app.add_middleware()` |
| `req.body` + Joi/Zod | Pydantic model parameter |
| `req.query` | Function params / `Query()` |
| `next(err)` + error middleware | `HTTPException` + `@app.exception_handler` |
| Passport / custom middleware | `Depends(get_current_user)` |
| `jsonwebtoken` | `PyJWT` / `python-jose` |
| `bcrypt` | `passlib[bcrypt]` / `bcrypt` |
| `ws` / Socket.io | `WebSocket` (built-in, Starlette) |
| Swagger setup (manual) | Automatic OpenAPI at `/docs` |
| `nodemon` | `uvicorn main:app --reload` |

### Starter Example

```python
# main.py
from fastapi import FastAPI, Depends, HTTPException, status, APIRouter, BackgroundTasks
from pydantic import BaseModel, EmailStr, Field

app = FastAPI(title="Learning API", version="1.0.0")
router = APIRouter(prefix="/api/v1/users", tags=["users"])

class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8)

class UserOut(BaseModel):
    id: int
    email: EmailStr
    model_config = {"from_attributes": True}      # ORM mode

fake_db: dict[int, dict] = {}

@router.post("/", response_model=UserOut, status_code=status.HTTP_201_CREATED)
async def create_user(payload: UserCreate, tasks: BackgroundTasks):
    user_id = len(fake_db) + 1
    fake_db[user_id] = {"id": user_id, "email": payload.email}
    tasks.add_task(send_welcome_email, payload.email)
    return fake_db[user_id]

@router.get("/{user_id}", response_model=UserOut)
async def get_user(user_id: int):
    if user_id not in fake_db:
        raise HTTPException(status_code=404, detail="User not found")
    return fake_db[user_id]

def send_welcome_email(email: str):
    print(f"Sending email to {email}")

app.include_router(router)
```

```bash
pip install "fastapi[standard]"
uvicorn main:app --reload      # docs at http://localhost:8000/docs
```

### Dependency Injection and Middleware

```python
import time
from fastapi import Request

@app.middleware("http")
async def add_process_time(request: Request, call_next):
    start = time.perf_counter()
    response = await call_next(request)
    response.headers["X-Process-Time"] = f"{time.perf_counter() - start:.4f}"
    return response

# Dependency: replaces Express "req.user" middleware pattern
async def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/me")
async def me(user=Depends(get_current_user), db=Depends(get_db)):
    return user
```

### JWT Authentication Flow

```python
from datetime import datetime, timedelta, timezone
from fastapi.security import OAuth2PasswordBearer
import jwt                                  # PyJWT
from passlib.context import CryptContext

SECRET_KEY = "load-from-env"                # never hardcode in real projects
ALGORITHM = "HS256"
pwd_context = CryptContext(schemes=["bcrypt"])
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/v1/auth/login")

def create_access_token(sub: str, minutes: int = 15) -> str:
    exp = datetime.now(timezone.utc) + timedelta(minutes=minutes)
    return jwt.encode({"sub": sub, "exp": exp}, SECRET_KEY, algorithm=ALGORITHM)

async def get_current_user(token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid token")
    return payload["sub"]

def require_role(role: str):                # authorization via dependency factory
    async def checker(user=Depends(get_current_user)):
        if role not in user.roles:
            raise HTTPException(status_code=403, detail="Forbidden")
        return user
    return checker
```

### WebSocket Example

```python
from fastapi import WebSocket, WebSocketDisconnect

@app.websocket("/ws/chat")
async def chat(ws: WebSocket):
    await ws.accept()
    try:
        while True:
            msg = await ws.receive_text()
            await ws.send_text(f"echo: {msg}")
    except WebSocketDisconnect:
        print("client disconnected")
```

### REST API Architecture Checklist

- [ ] Versioned routes (`/api/v1`)
- [ ] Consistent error format
- [ ] Pagination (limit/offset or cursor)
- [ ] Filtering and sorting
- [ ] Idempotent `PUT`/`DELETE`
- [ ] Proper status codes (201, 204, 400, 401, 403, 404, 409, 422)
- [ ] Separate request/response schemas (never return password hashes)
- [ ] OpenAPI documentation with examples

### Practical Tasks

- [ ] Rebuild an existing Express CRUD API in FastAPI.
- [ ] Add JWT login, refresh tokens, and role-based access.
- [ ] Write a timing + request-ID logging middleware.
- [ ] Send emails via `BackgroundTasks`.
- [ ] Build a live notifications feed with WebSockets.

### Real-World Backend Use Cases

- Public/internal REST APIs with automatic validation and docs.
- Auth service issuing JWTs for a React frontend.
- Webhook receivers (Stripe, GitHub) with signature verification.
- Real-time dashboards and chat.

### Interview Questions

1. Why is FastAPI fast? What are Starlette and Pydantic doing underneath?
2. `async def` vs `def` endpoints: what happens to each?
3. How does dependency injection work in FastAPI? Show a use case.
4. Pydantic v2 vs dataclasses vs ORM models: where does each belong?
5. How do you implement refresh tokens and token revocation?
6. How do you handle CORS and CSRF in an API + SPA setup?
7. FastAPI vs Django vs Flask: trade-offs?
8. When do you use `BackgroundTasks` vs Celery/RQ?

### Official Docs

- [FastAPI](https://fastapi.tiangolo.com/)
- [Pydantic](https://docs.pydantic.dev/)
- [Starlette](https://www.starlette.io/)
- [Uvicorn](https://www.uvicorn.org/)
- [FastAPI Security Tutorial](https://fastapi.tiangolo.com/tutorial/security/)

### Mini Projects: **REST API (Todo/Notes)** and **Authentication System**

---

## 7. Database Integration

📁 `07-database-integration/`

### 🟢 Beginner

- [ ] PostgreSQL with SQLAlchemy (engine, session, models)
- [ ] CRUD operations
- [ ] PyMongo basics (MongoDB CRUD)

### 🟡 Intermediate

- [ ] Relationships (one-to-many, many-to-many)
- [ ] Alembic migrations
- [ ] Transactions
- [ ] Indexing
- [ ] Redis caching

### 🔴 Advanced

- [ ] Async SQLAlchemy 2.0 (`asyncpg`)
- [ ] N+1 query problem (`selectinload`, `joinedload`)
- [ ] Connection pooling and query optimization (`EXPLAIN ANALYZE`)
- [ ] Motor (async MongoDB), Redis patterns (cache-aside, rate limit, pub/sub)

### Tooling Map

| Node.js | Python |
|---|---|
| `pg` / Prisma / Sequelize / TypeORM | SQLAlchemy 2.0 (+ `asyncpg`) |
| Knex/Prisma migrations | Alembic |
| `mongodb` driver / Mongoose | PyMongo / Motor (ODM options: Beanie, MongoEngine) |
| `ioredis` | `redis-py` |

### SQLAlchemy 2.0 Model and Session

```python
from sqlalchemy import ForeignKey, String, create_engine, select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship, sessionmaker

class Base(DeclarativeBase): pass

class User(Base):
    __tablename__ = "users"
    id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    posts: Mapped[list["Post"]] = relationship(back_populates="author", cascade="all, delete-orphan")

class Post(Base):
    __tablename__ = "posts"
    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str]
    author_id: Mapped[int] = mapped_column(ForeignKey("users.id"), index=True)
    author: Mapped[User] = relationship(back_populates="posts")

engine = create_engine("postgresql+psycopg://user:pass@localhost/app", pool_size=10)
SessionLocal = sessionmaker(engine, expire_on_commit=False)

# CRUD
with SessionLocal() as db:
    user = User(email="ada@example.com")
    db.add(user)
    db.commit()                                         # Create

    found = db.scalar(select(User).where(User.email == "ada@example.com"))   # Read
    found.email = "ada@new.com"; db.commit()                                 # Update
    db.delete(found); db.commit()                                            # Delete

# Transaction (atomic)
with SessionLocal.begin() as db:                        # commit on success, rollback on error
    db.add(User(email="a@x.com"))
    db.add(User(email="b@x.com"))
```

### Alembic Workflow

```bash
alembic init migrations
alembic revision --autogenerate -m "create users and posts"
alembic upgrade head
alembic downgrade -1
```

### MongoDB with PyMongo

```python
from pymongo import MongoClient, ASCENDING

client = MongoClient("mongodb://localhost:27017")
db = client["app"]

db.users.create_index([("email", ASCENDING)], unique=True)
db.users.insert_one({"email": "ada@example.com", "tags": ["admin"]})
user = db.users.find_one({"email": "ada@example.com"})
db.users.update_one({"email": "ada@example.com"}, {"$set": {"active": True}})
db.users.delete_one({"email": "ada@example.com"})

# Aggregation (same pipeline syntax as Node)
list(db.orders.aggregate([
    {"$match": {"status": "paid"}},
    {"$group": {"_id": "$user_id", "total": {"$sum": "$amount"}}},
]))
```

### Redis Cache-Aside Pattern

```python
import json, redis

r = redis.Redis(host="localhost", decode_responses=True)

def get_product(product_id: int):
    key = f"product:{product_id}"
    if cached := r.get(key):                  # walrus operator
        return json.loads(cached)
    product = db_fetch_product(product_id)    # slow DB call
    r.setex(key, 300, json.dumps(product))    # TTL 5 minutes
    return product

def invalidate(product_id: int):
    r.delete(f"product:{product_id}")
```

### SQL vs NoSQL Decision Table

| Need | Choose |
|---|---|
| Relations, transactions, reporting | PostgreSQL |
| Flexible/nested documents, rapid schema change | MongoDB |
| Caching, sessions, rate limits, queues | Redis |

### Practical Tasks

- [ ] Model users, posts, and tags with 1-N and N-N relationships.
- [ ] Create and roll back an Alembic migration that adds a column.
- [ ] Demonstrate and fix an N+1 query problem.
- [ ] Add composite and partial indexes; compare `EXPLAIN ANALYZE` output.
- [ ] Cache an expensive endpoint in Redis with invalidation on write.
- [ ] Implement a money transfer with a transaction and a forced failure.

### Real-World Backend Use Cases

- Transactional order and payment processing.
- Event/audit logs and flexible product catalogs in MongoDB.
- Redis for session storage, rate limiting, and hot-path caching.

### Interview Questions

1. What is the N+1 problem and how do you solve it in SQLAlchemy?
2. Explain ACID and isolation levels.
3. How do indexes work? When can they hurt performance?
4. Session lifecycle in SQLAlchemy: `add`, `flush`, `commit`, `rollback`, `expire`.
5. How do you do zero-downtime migrations with Alembic?
6. Cache invalidation strategies: TTL, write-through, cache-aside.
7. PostgreSQL JSONB vs MongoDB: when do you choose which?

### Official Docs

- [SQLAlchemy 2.0](https://docs.sqlalchemy.org/en/20/)
- [Alembic](https://alembic.sqlalchemy.org/)
- [PyMongo](https://pymongo.readthedocs.io/)
- [Motor](https://motor.readthedocs.io/)
- [redis-py](https://redis.readthedocs.io/)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)

### Mini Projects: **PostgreSQL Backend**, **MongoDB Backend**, **Redis Caching System**

---

## 8. Professional Backend Engineering

📁 `08-backend-architecture/` and `09-testing/`

### 🟢 Beginner

- [ ] Logging (`logging` module, levels, handlers)
- [ ] Error handling strategy
- [ ] Unit testing with pytest
- [ ] Debugging (`pdb`, IDE debugger)

### 🟡 Intermediate

- [ ] MVC architecture
- [ ] Repository pattern
- [ ] Service layer
- [ ] Integration testing (test DB, `TestClient`)
- [ ] API security basics (OWASP Top 10)
- [ ] Fixtures, mocking, parametrization

### 🔴 Advanced

- [ ] Clean architecture / hexagonal architecture
- [ ] Structured logging, tracing, metrics (OpenTelemetry, Prometheus)
- [ ] Performance optimization (profiling, caching, async tuning, query tuning)
- [ ] Test coverage strategy, contract tests, load testing (Locust)

### Layered Architecture

```
app/
├── main.py                 # app factory, router registration
├── core/                   # config, security, logging
│   ├── config.py
│   └── security.py
├── api/
│   └── v1/
│       ├── routes/         # controllers: HTTP only
│       └── deps.py         # dependency providers
├── schemas/                # Pydantic request/response models
├── models/                 # SQLAlchemy ORM models
├── repositories/           # data access (DB queries only)
├── services/               # business logic (no HTTP, no SQL)
└── tests/
```

| Layer | Responsibility | Express Equivalent |
|---|---|---|
| Route | Parse input, call service, return response | Controller / route handler |
| Service | Business rules, orchestration | Service module |
| Repository | DB queries | DAO / Mongoose model methods |
| Schema | Validation and serialization | Joi / Zod schemas |
| Model | Persistence mapping | Mongoose / Sequelize model |

### Repository + Service Example

```python
# repositories/user_repository.py
class UserRepository:
    def __init__(self, db: Session):
        self.db = db
    def get_by_email(self, email: str) -> User | None:
        return self.db.scalar(select(User).where(User.email == email))
    def add(self, user: User) -> User:
        self.db.add(user); self.db.flush(); return user

# services/user_service.py
class UserService:
    def __init__(self, repo: UserRepository, hasher):
        self.repo, self.hasher = repo, hasher
    def register(self, email: str, password: str) -> User:
        if self.repo.get_by_email(email):
            raise EmailAlreadyExists(email)
        return self.repo.add(User(email=email, password_hash=self.hasher(password)))
```

### Logging and Error Handling

```python
import logging

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(name)s %(message)s",
)
logger = logging.getLogger(__name__)

class AppError(Exception):
    status_code = 400
    def __init__(self, message: str):
        self.message = message

class NotFoundError(AppError):
    status_code = 404

@app.exception_handler(AppError)
async def app_error_handler(request: Request, exc: AppError):
    logger.warning("handled error: %s", exc.message)
    return JSONResponse(status_code=exc.status_code, content={"error": exc.message})

# Log exceptions with traceback
try:
    risky()
except Exception:
    logger.exception("risky() failed")
```

### Testing with pytest

```python
# tests/test_users.py
import pytest
from fastapi.testclient import TestClient
from app.main import app

@pytest.fixture
def client():
    return TestClient(app)

def test_create_user(client):
    r = client.post("/api/v1/users/", json={"email": "a@b.com", "password": "secret123"})
    assert r.status_code == 201
    assert r.json()["email"] == "a@b.com"

@pytest.mark.parametrize("password", ["", "short", "1234567"])
def test_rejects_weak_password(client, password):
    r = client.post("/api/v1/users/", json={"email": "a@b.com", "password": password})
    assert r.status_code == 422

# Unit test with mock
from unittest.mock import Mock

def test_register_duplicate_email():
    repo = Mock(); repo.get_by_email.return_value = object()
    service = UserService(repo, hasher=lambda p: p)
    with pytest.raises(EmailAlreadyExists):
        service.register("a@b.com", "x")
```

```bash
pytest -v --cov=app --cov-report=term-missing
```

### Jest vs pytest

| Jest | pytest |
|---|---|
| `describe` / `it` | Plain functions `test_*` |
| `expect(x).toBe(y)` | `assert x == y` |
| `beforeEach` | `@pytest.fixture` |
| `jest.fn()` / `jest.mock()` | `unittest.mock` / `pytest-mock` |
| `it.each` | `@pytest.mark.parametrize` |
| `supertest` | `TestClient` / `httpx.AsyncClient` |

### API Security Checklist

- [ ] Hash passwords with bcrypt/argon2
- [ ] Short-lived access tokens, rotating refresh tokens
- [ ] Input validation everywhere (Pydantic)
- [ ] Parameterized queries only (ORM or bound params)
- [ ] CORS restricted to known origins
- [ ] Rate limiting (e.g., `slowapi` or Redis-based)
- [ ] Secrets in environment variables (`pydantic-settings`), never in Git
- [ ] HTTPS and security headers
- [ ] Dependency scanning (`pip-audit`, Dependabot)
- [ ] Do not leak stack traces or internal errors to clients

### Practical Tasks

- [ ] Refactor a fat route handler into route, service, and repository layers.
- [ ] Achieve 85%+ coverage on a service layer with unit tests.
- [ ] Write integration tests against a temporary PostgreSQL (Testcontainers or Docker).
- [ ] Add JSON structured logging with request IDs.
- [ ] Debug a failing test using `pytest --pdb`.
- [ ] Load test an endpoint with Locust and fix the top bottleneck.

### Real-World Backend Use Cases

- Swappable infrastructure (change DB/payment provider without touching business logic).
- Reliable CI via fast unit tests and focused integration tests.
- Production incident debugging through structured logs and tracing.

### Interview Questions

1. Explain clean architecture. How does dependency inversion apply?
2. Repository pattern: benefits vs over-engineering risk?
3. Unit vs integration vs end-to-end tests: how do you balance them?
4. What are pytest fixtures and scopes?
5. How do you structure logging for a distributed system?
6. How would you protect an API against brute force and injection?
7. Name common causes of slow endpoints and how you diagnose them.

### Official Docs

- [pytest](https://docs.pytest.org/)
- [`logging` HOWTO](https://docs.python.org/3/howto/logging.html)
- [`unittest.mock`](https://docs.python.org/3/library/unittest.mock.html)
- [OWASP API Security Top 10](https://owasp.org/API-Security/)
- [pydantic-settings](https://docs.pydantic.dev/latest/concepts/pydantic_settings/)

---

## 9. DevOps and Deployment

📁 `10-devops-and-deployment/`

### 🟢 Beginner

- [ ] Docker (images, containers, Dockerfile)
- [ ] Docker Compose (app + Postgres + Redis)
- [ ] Uvicorn

### 🟡 Intermediate

- [ ] Gunicorn with Uvicorn workers
- [ ] Nginx reverse proxy
- [ ] AWS EC2 deployment
- [ ] AWS RDS (managed PostgreSQL)
- [ ] AWS S3 (uploads, presigned URLs, `boto3`)
- [ ] GitHub Actions
- [ ] CI/CD pipeline

### 🔴 Advanced

- [ ] AWS Lambda (Mangum adapter for FastAPI)
- [ ] Multi-stage Docker builds, image hardening
- [ ] Zero-downtime deployments (rolling/blue-green)
- [ ] Infrastructure as Code (Terraform), secrets management (AWS SSM/Secrets Manager)

### Dockerfile (production-minded)

```dockerfile
FROM python:3.12-slim AS base
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .
RUN useradd -m appuser && chown -R appuser /app
USER appuser

EXPOSE 8000
CMD ["gunicorn", "app.main:app", "-k", "uvicorn.workers.UvicornWorker", "-w", "4", "-b", "0.0.0.0:8000"]
```

### Docker Compose

```yaml
services:
  api:
    build: .
    ports: ["8000:8000"]
    env_file: .env
    depends_on:
      db: { condition: service_healthy }
      redis: { condition: service_started }

  db:
    image: postgres:16
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: secret
      POSTGRES_DB: app
    volumes: [pgdata:/var/lib/postgresql/data]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app"]
      interval: 5s
      retries: 5

  redis:
    image: redis:7-alpine

volumes:
  pgdata:
```

### Nginx Reverse Proxy

```nginx
server {
    listen 80;
    server_name api.example.com;

    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # WebSocket support
    location /ws/ {
        proxy_pass http://127.0.0.1:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

### GitHub Actions CI

```yaml
# .github/workflows/ci.yml
name: CI
on:
  push: { branches: [main] }
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16
        env: { POSTGRES_PASSWORD: postgres }
        ports: ["5432:5432"]
        options: >-
          --health-cmd pg_isready --health-interval 5s --health-retries 5
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: "3.12", cache: pip }
      - run: pip install -r requirements.txt -r requirements-dev.txt
      - run: ruff check .
      - run: mypy app
      - run: pytest --cov=app
        env:
          DATABASE_URL: postgresql+psycopg://postgres:postgres@localhost:5432/postgres
```

### Deployment Options Comparison

| Option | Best For | Trade-off |
|---|---|---|
| EC2 + Docker + Nginx | Full control, learning infrastructure | You manage patching and scaling |
| ECS/Fargate | Containers without servers to manage | More AWS concepts |
| Lambda + Mangum | Spiky, low-traffic APIs | Cold starts, connection pooling issues |
| RDS | Managed PostgreSQL | Cost, networking (VPC/security groups) |
| S3 | File storage | Use presigned URLs; keep buckets private |

### Uvicorn vs Gunicorn

| Tool | Role | Node Analogy |
|---|---|---|
| Uvicorn | ASGI server (event loop) | `node server.js` |
| Gunicorn | Process manager spawning workers | PM2 / cluster module |
| Nginx | Reverse proxy, TLS, static files | Nginx in front of Node |

### Practical Tasks

- [ ] Dockerize your FastAPI app and run API + Postgres + Redis with Compose.
- [ ] Deploy to an EC2 instance behind Nginx with HTTPS (Let's Encrypt).
- [ ] Move the DB to RDS; restrict access with security groups.
- [ ] Upload files to S3 using presigned URLs.
- [ ] Create a GitHub Actions pipeline: lint, type-check, test, build image, deploy.
- [ ] Deploy a small endpoint on Lambda with API Gateway.

### Real-World Backend Use Cases

- Reproducible environments across dev, CI, and prod.
- Automated release pipeline with rollback.
- Offloading media storage to S3 and heavy jobs to Lambda.

### Interview Questions

1. Why use Gunicorn with Uvicorn workers? How do you choose the worker count?
2. Explain multi-stage Docker builds and why they matter.
3. How do you manage secrets in CI/CD and production?
4. How would you achieve zero-downtime deployment?
5. What are the pitfalls of running FastAPI on Lambda?
6. How do security groups, VPCs, and subnets relate for EC2 and RDS?
7. How do you handle database migrations in a CI/CD pipeline?

### Official Docs

- [Docker Docs](https://docs.docker.com/)
- [Docker Compose](https://docs.docker.com/compose/)
- [AWS EC2](https://docs.aws.amazon.com/ec2/), [RDS](https://docs.aws.amazon.com/rds/), [S3](https://docs.aws.amazon.com/s3/), [Lambda](https://docs.aws.amazon.com/lambda/)
- [Boto3](https://boto3.amazonaws.com/v1/documentation/api/latest/index.html)
- [Nginx Docs](https://nginx.org/en/docs/)
- [Gunicorn](https://docs.gunicorn.org/)
- [GitHub Actions](https://docs.github.com/en/actions)
- [FastAPI Deployment](https://fastapi.tiangolo.com/deployment/)

---

## 10. Real-World Projects

📁 `11-projects/`

| # | Project | Level | Core Skills | Status |
|---|---|---|---|---|
| 1 | CLI Task Manager | 🟢 | Fundamentals, file I/O, JSON, `argparse`/Typer | - [ ] |
| 2 | File Automation Tool | 🟢 | `pathlib`, `shutil`, generators, scheduling | - [ ] |
| 3 | REST API (Notes/Todo) | 🟡 | FastAPI, Pydantic, routing, validation | - [ ] |
| 4 | Authentication System | 🟡 | JWT, refresh tokens, OAuth2, RBAC | - [ ] |
| 5 | PostgreSQL Backend | 🟡 | SQLAlchemy, Alembic, relationships, transactions | - [ ] |
| 6 | MongoDB Backend | 🟡 | PyMongo/Motor, aggregation, indexing | - [ ] |
| 7 | Redis Caching System | 🟡 | Cache-aside, TTL, rate limiter, pub/sub | - [ ] |
| 8 | Multi-Tenant SaaS Backend | 🔴 | Tenant isolation, RBAC, billing hooks, architecture | - [ ] |
| 9 | E-Commerce Backend | 🔴 | Orders, payments, inventory, async tasks, Docker, CI/CD | - [ ] |

### Project Briefs

#### 1. CLI Task Manager 🟢
- Commands: `add`, `list`, `done`, `delete`, `search`.
- Persist to JSON; add priorities, due dates, and colored output (`rich`).
- **Stretch:** package it with `pyproject.toml` and publish locally via `pipx`.

#### 2. File Automation Tool 🟢
- Organize a Downloads folder by file type and date.
- Rename in bulk, find duplicates by hash, generate a summary CSV.
- **Stretch:** watch a folder with `watchdog` and run on schedule.

#### 3. REST API 🟡
- CRUD for notes with tags, pagination, search, and soft delete.
- Pydantic schemas, error handlers, OpenAPI examples.
- **Stretch:** ETag/conditional requests and rate limiting.

#### 4. Authentication System 🟡
- Register, login, refresh, logout, password reset, email verification.
- Roles and permissions; token revocation list in Redis.
- **Stretch:** Google OAuth2 login.

#### 5. PostgreSQL Backend 🟡
- Blog/forum schema: users, posts, comments, likes, tags.
- Alembic migrations, repository pattern, N+1 fixes, full-text search.

#### 6. MongoDB Backend 🟡
- Activity feed or product catalog with flexible attributes.
- Aggregation pipelines, TTL indexes, text search.

#### 7. Redis Caching System 🟡
- Cache-aside for heavy endpoints, cache stampede protection.
- Sliding-window rate limiter, leaderboard with sorted sets.

#### 8. Multi-Tenant SaaS Backend 🔴
- Tenancy strategy: shared schema with `tenant_id` (row-level security) vs schema-per-tenant.
- Orgs, members, invitations, RBAC, API keys, usage metering.
- Subscription plans with Stripe webhooks; audit logging.
- Docker Compose, CI/CD, 85%+ test coverage.

#### 9. E-Commerce Backend 🔴
- Catalog, cart, checkout, orders, inventory, payments, coupons.
- Transactional stock reservation; idempotent payment webhooks.
- Async order emails, Celery/RQ workers, Redis caching, S3 product images.
- Deploy to AWS (EC2/ECS + RDS + S3) with GitHub Actions.

### Project Definition of Done

- [ ] `README.md` with setup, architecture diagram, and API examples
- [ ] Type hints and `ruff` + `mypy` clean
- [ ] Tests with meaningful coverage
- [ ] Dockerized
- [ ] `.env.example` provided; no secrets committed
- [ ] CI pipeline green

---

## 11. Repository Structure

```
python-learning/
│
├── README.md
├── 01-python-fundamentals/
├── 02-intermediate-python/
├── 03-oop/
├── 04-advanced-python/
├── 05-modules-and-packages/
├── 06-fastapi/
├── 07-database-integration/
├── 08-backend-architecture/
├── 09-testing/
├── 10-devops-and-deployment/
├── 11-projects/
└── resources/
```

### Standard Topic Folder Template

```
<topic>/
├── README.md          # concise explanation + JS comparison + interview Qs
├── examples/          # runnable .py files
├── exercises/         # problems with TODOs
├── solutions/         # reference solutions (attempt exercises first!)
└── mini-project/      # small project applying the topic
```

### Folder to README Section Map

| Folder | README Section |
|---|---|
| `01-python-fundamentals/` | [2. Fundamentals](#2-python-fundamentals) |
| `02-intermediate-python/` | [3. Intermediate](#3-intermediate-python) |
| `03-oop/` | [4. OOP](#4-object-oriented-programming) |
| `04-advanced-python/` | [5. Advanced](#5-advanced-python) |
| `05-modules-and-packages/` | [2. Fundamentals](#2-python-fundamentals) (modules and packages) |
| `06-fastapi/` | [6. Backend](#6-python-backend-development-fastapi) |
| `07-database-integration/` | [7. Databases](#7-database-integration) |
| `08-backend-architecture/` | [8. Engineering](#8-professional-backend-engineering) |
| `09-testing/` | [8. Engineering](#8-professional-backend-engineering) (testing) |
| `10-devops-and-deployment/` | [9. DevOps](#9-devops-and-deployment) |
| `11-projects/` | [10. Projects](#10-real-world-projects) |
| `resources/` | Cheat sheets, links, interview bank |

### Suggested Tooling

| Purpose | Tool |
|---|---|
| Formatter/Linter | `ruff` (replaces black, flake8, isort) |
| Type checker | `mypy` or `pyright` |
| Env/deps | `uv` or `poetry` |
| Pre-commit | `pre-commit` hooks for ruff + mypy |
| Task runner | `Makefile` or `just` |

---

## 12. Master Progress Checklist

### Phase 1: Fundamentals (Weeks 1-2)
- [ ] Environment setup complete
- [ ] Variables, types, strings, operators
- [ ] Conditionals and loops
- [ ] Lists, tuples, sets, dictionaries
- [ ] Functions and lambdas
- [ ] Comprehensions
- [ ] Exception handling
- [ ] Modules and packages
- [ ] **Project:** CLI Task Manager
- [ ] Phase interview questions reviewed

### Phase 2: Intermediate Python (Weeks 3-4)
- [ ] File handling, JSON, CSV
- [ ] Built-in modules
- [ ] Iterators and generators
- [ ] Closures and decorators
- [ ] `*args` / `**kwargs`
- [ ] Virtual environments and pip
- [ ] **Project:** File Automation Tool
- [ ] Phase interview questions reviewed

### Phase 3: OOP (Weeks 5-6)
- [ ] Classes, objects, constructors
- [ ] Inheritance, encapsulation, polymorphism, abstraction
- [ ] Static/class methods, properties
- [ ] Magic methods
- [ ] Dataclasses
- [ ] Composition vs inheritance
- [ ] **Project:** Library Management System
- [ ] Phase interview questions reviewed

### Phase 4: Advanced Python (Weeks 7-9)
- [ ] Type hints and mypy
- [ ] Context managers
- [ ] Advanced decorators
- [ ] Memory management and garbage collection
- [ ] GIL
- [ ] Multithreading and multiprocessing
- [ ] Asyncio and async/await
- [ ] Performance profiling and optimization
- [ ] **Project:** Async URL Health Checker
- [ ] Phase interview questions reviewed

### Phase 5: FastAPI Backend (Weeks 10-12)
- [ ] Routing, HTTP methods, validation
- [ ] Pydantic models
- [ ] Middleware
- [ ] Dependency injection
- [ ] JWT authentication and authorization
- [ ] OAuth2
- [ ] Background tasks
- [ ] WebSockets
- [ ] REST architecture
- [ ] **Projects:** REST API, Authentication System
- [ ] Phase interview questions reviewed

### Phase 6: Databases (Weeks 13-15)
- [ ] SQLAlchemy and PostgreSQL
- [ ] Alembic migrations
- [ ] CRUD, relationships, transactions, indexing
- [ ] PyMongo / MongoDB
- [ ] Redis caching
- [ ] **Projects:** PostgreSQL Backend, MongoDB Backend, Redis Caching System
- [ ] Phase interview questions reviewed

### Phase 7: Professional Engineering (Weeks 16-18)
- [ ] Clean architecture, MVC
- [ ] Repository pattern and service layer
- [ ] Logging and error handling
- [ ] API security
- [ ] pytest: unit and integration tests
- [ ] Debugging and performance optimization
- [ ] Phase interview questions reviewed

### Phase 8: DevOps (Weeks 19-21)
- [ ] Docker and Docker Compose
- [ ] Uvicorn, Gunicorn, Nginx
- [ ] AWS EC2, RDS, S3, Lambda
- [ ] GitHub Actions CI/CD
- [ ] Phase interview questions reviewed

### Phase 9: Capstone (Weeks 22-26)
- [ ] **Project:** Multi-Tenant SaaS Backend
- [ ] **Project:** E-Commerce Backend
- [ ] Portfolio README polished, deployed demo live
- [ ] Mock interviews completed

### Overall Progress

| Phase | Topics | Done | Progress |
|---|---|---|---|
| 1. Fundamentals | 10 | 0 | ░░░░░░░░░░ 0% |
| 2. Intermediate | 8 | 0 | ░░░░░░░░░░ 0% |
| 3. OOP | 8 | 0 | ░░░░░░░░░░ 0% |
| 4. Advanced | 10 | 0 | ░░░░░░░░░░ 0% |
| 5. FastAPI | 11 | 0 | ░░░░░░░░░░ 0% |
| 6. Databases | 7 | 0 | ░░░░░░░░░░ 0% |
| 7. Engineering | 7 | 0 | ░░░░░░░░░░ 0% |
| 8. DevOps | 5 | 0 | ░░░░░░░░░░ 0% |
| 9. Capstone | 4 | 0 | ░░░░░░░░░░ 0% |

---

## 13. Resources

### Official Documentation Hub

| Topic | Link |
|---|---|
| Python | https://docs.python.org/3/ |
| Python Standard Library | https://docs.python.org/3/library/ |
| PEP 8 Style Guide | https://peps.python.org/pep-0008/ |
| PEP Index | https://peps.python.org/ |
| FastAPI | https://fastapi.tiangolo.com/ |
| Pydantic | https://docs.pydantic.dev/ |
| SQLAlchemy | https://docs.sqlalchemy.org/ |
| pytest | https://docs.pytest.org/ |
| Docker | https://docs.docker.com/ |
| AWS | https://docs.aws.amazon.com/ |

### Recommended Books

- *Fluent Python* by Luciano Ramalho (deep, idiomatic Python)
- *Architecture Patterns with Python* by Percival and Gregory (clean architecture, repository, DDD)
- *Effective Python* by Brett Slatkin (best practices)
- *High Performance Python* by Gorelick and Ozsvald (performance)

### Practice Platforms

- LeetCode, Exercism (Python track), Codewars
- Real Python (tutorials) and Python Morsels

### Quick Reference: Idiomatic Python vs JS Habits

| Avoid (JS habit) | Prefer (Pythonic) |
|---|---|
| `for i in range(len(arr))` | `for item in arr` / `enumerate(arr)` |
| Manual `.append` loops to transform | List comprehensions |
| `if x == None` | `if x is None` |
| `if len(items) > 0` | `if items:` |
| Building strings with `+` in loops | `"".join(parts)` / f-strings |
| `try/finally` for cleanup | `with` statement |
| Plain dict for structured data | `dataclass` / Pydantic model |
| Returning many values via dict | Tuple unpacking / `NamedTuple` |
| Global mutable state | Dependency injection |

### Cross-Cutting Interview Prep

- [ ] Explain how a request flows through FastAPI from Nginx to the database and back.
- [ ] Design a URL shortener, rate limiter, and notification system.
- [ ] Explain consistency, caching, and queue trade-offs in your SaaS project.
- [ ] Walk through your CI/CD pipeline and rollback strategy.
- [ ] Compare Node/Express and Python/FastAPI architectures honestly (strengths, weaknesses).

---

## Contributing and Notes

This is a personal learning repository. Suggested workflow:

1. Create a branch per phase: `phase-1-fundamentals`.
2. Open a PR to `main` when a phase is complete and self-review it.
3. Tag milestones: `git tag phase-1-complete`.

---

**Start here:** create `01-python-fundamentals/`, set up your environment, and begin the first checklist. Consistency beats intensity. 🚀