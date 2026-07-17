import type { Difficulty, Language, Question, Quiz } from "@/types";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

interface RawQuestion {
  text: string;
  options: [string, string, string, string];
  correctIndex: number;
}

const q = (
  text: string,
  options: [string, string, string, string],
  correctIndex = 0
): RawQuestion => ({ text, options, correctIndex });

const LANGUAGE_TITLES: Record<Language, string> = {
  javascript: "JavaScript",
  typescript: "TypeScript",
  python: "Python",
  golang: "Go",
};

const QUESTIONS_PER_QUIZ = 6;

/**
 * Splits a question pool into quizzes of 6 questions.
 * Options are deterministically rotated per question so correct answers
 * land on different letters (A–D) instead of always the same position.
 */
function buildQuizzes(
  language: Language,
  difficulty: Difficulty,
  pool: RawQuestion[]
): Quiz[] {
  const quizzes: Quiz[] = [];
  const quizCount = Math.floor(pool.length / QUESTIONS_PER_QUIZ);

  for (let n = 0; n < quizCount; n++) {
    const id = `${language}-${difficulty.toLowerCase()}-${n + 1}`;
    const slice = pool.slice(n * QUESTIONS_PER_QUIZ, (n + 1) * QUESTIONS_PER_QUIZ);

    const questions: Question[] = slice.map((raw, i) => {
      const rotation = (n + i) % 4;
      const options = [
        ...raw.options.slice(rotation),
        ...raw.options.slice(0, rotation),
      ];
      const correctIndex = (raw.correctIndex - rotation + 4) % 4;
      return { id: `${id}-q${i + 1}`, text: raw.text, options, correctIndex };
    });

    quizzes.push({
      id,
      title: `${LANGUAGE_TITLES[language]} ${difficulty} Quiz ${n + 1}`,
      language,
      difficulty,
      questions,
    });
  }

  return quizzes;
}

/* ------------------------------------------------------------------ */
/* JavaScript — 4 Beginner, 4 Intermediate, 4 Advanced (12 quizzes)    */
/* ------------------------------------------------------------------ */

const jsBeginner: RawQuestion[] = [
  q("Which keyword declares a block-scoped variable?", ["let", "var", "function", "static"]),
  q("What is the result of `typeof \"hello\"`?", ["\"string\"", "\"String\"", "\"text\"", "\"char\""]),
  q("Which symbol starts a single-line comment?", ["//", "/*", "#", "<!--"]),
  q("What does `console.log(2 + \"2\")` print?", ["\"22\"", "4", "NaN", "undefined"]),
  q("Which method adds an element to the end of an array?", ["push()", "pop()", "shift()", "unshift()"]),
  q("What is the value of a declared but unassigned variable?", ["undefined", "null", "0", "NaN"]),
  q("Which operator checks equality of both value and type?", ["===", "==", "=", "!="]),
  q("How do you write a function declaration in JavaScript?", ["function myFn() {}", "def myFn():", "fn myFn() {}", "func myFn() {}"]),
  q("What does `Array.isArray([])` return?", ["true", "false", "undefined", "It throws an error"]),
  q("Which of these is NOT a primitive type?", ["object", "string", "number", "boolean"]),
  q("What does `\"5\" * 2` evaluate to?", ["10", "\"52\"", "NaN", "\"10\""]),
  q("How do you access the first element of the array `arr`?", ["arr[0]", "arr(0)", "arr.first()", "arr{0}"]),
  q("Which method converts JSON text into a JavaScript object?", ["JSON.parse()", "JSON.stringify()", "JSON.toObject()", "JSON.decode()"]),
  q("What is the output of `Boolean(\"\")`?", ["false", "true", "undefined", "null"]),
  q("Which loop always runs its body at least once?", ["do...while", "for", "while", "forEach"]),
  q("Which keyword exits a loop early?", ["break", "stop", "exit", "skip"]),
  q("Which method removes the last element from an array?", ["pop()", "push()", "slice()", "shift()"]),
  q("What does `document.getElementById` return when no element matches?", ["null", "undefined", "false", "An empty string"]),
  q("Which keyword declares a constant that cannot be reassigned?", ["const", "let", "var", "define"]),
  q("What is the result of `10 % 3`?", ["1", "3", "0", "0.33"]),
  q("How do you convert the string \"42\" into a number?", ["Number(\"42\")", "\"42\".toNumber()", "int(\"42\")", "cast(\"42\")"]),
  q("Which event fires when a user clicks an element?", ["click", "hover", "change", "load"]),
  q("What does `arr.length` return?", ["The number of elements", "The last element", "The first index", "The memory size"]),
  q("Template literals are written using which character?", ["Backticks (`)", "Single quotes (')", "Double quotes (\")", "Parentheses ( )"]),
];

const jsIntermediate: RawQuestion[] = [
  q("What does `[1, 2, 3].map(x => x * 2)` return?", ["[2, 4, 6]", "[1, 2, 3, 1, 2, 3]", "[1, 4, 9]", "6"]),
  q("What is a closure?", ["A function bundled with its lexical scope", "A loop inside a function", "An immediately invoked function", "A private class field"]),
  q("What value does `Promise.resolve(5).then(x => x + 1)` resolve to?", ["6", "5", "undefined", "A pending promise"]),
  q("What does the spread operator (...) do with an array?", ["Expands its elements in place", "Deletes its elements", "Sorts its elements", "Reverses its elements"]),
  q("After `let { a } = { a: 1, b: 2 }`, what is the value of `a`?", ["1", "undefined", "2", "{ a: 1 }"]),
  q("What is the output of `typeof null`?", ["\"object\"", "\"null\"", "\"undefined\"", "\"boolean\""]),
  q("Which method creates a new array with elements that pass a test?", ["filter()", "map()", "reduce()", "find()"]),
  q("What does `Array.prototype.reduce` return?", ["A single accumulated value", "Always a new array", "A boolean", "The original array"]),
  q("What is event bubbling?", ["Events propagate from the target up through its ancestors", "Events fire twice", "Events propagate from the document down", "Events are cancelled automatically"]),
  q("What does `setTimeout(fn, 0)` actually do?", ["Queues fn to run after the current call stack clears", "Runs fn immediately and synchronously", "Cancels fn", "Blocks until fn finishes"]),
  q("What is the result of `NaN === NaN`?", ["false", "true", "undefined", "It throws an error"]),
  q("Which keyword pauses an async function until a promise settles?", ["await", "wait", "yield", "defer"]),
  q("What does `'use strict'` do?", ["Enables stricter parsing and error handling", "Speeds up execution", "Minifies the code", "Disables ES6 features"]),
  q("How do arrow functions differ from regular functions?", ["They have no `this` binding of their own", "They are always asynchronous", "They cannot take arguments", "They are hoisted with their body"]),
  q("What does `JSON.stringify({ a: undefined })` return?", ["\"{}\"", "'{\"a\":null}'", "'{\"a\":\"undefined\"}'", "It throws an error"]),
  q("Is `const arr = [1, 2]; arr.push(3);` valid?", ["Yes — const prevents reassignment, not mutation", "No — const values are immutable", "Only in strict mode", "Only if arr is frozen"]),
  q("What is the output of `0.1 + 0.2 === 0.3`?", ["false", "true", "NaN", "undefined"]),
  q("Which array method checks whether at least one element passes a test?", ["some()", "every()", "includes()", "has()"]),
  q("What is hoisting?", ["Declarations are moved to the top of their scope during compilation", "Variables are deleted after use", "Functions always run first", "Imports are loaded lazily"]),
  q("What does passing `true` as the third argument of addEventListener enable?", ["Handling the event in the capture phase", "Bubbling only", "One-time firing", "Passive listening"]),
  q("What is the result of `[...\"abc\"]`?", ["[\"a\", \"b\", \"c\"]", "[\"abc\"]", "\"abc\"", "A syntax error"]),
  q("Which statement about `let` in a for-loop is true?", ["Each iteration gets a fresh binding", "It leaks into global scope", "It hoists with its value", "It behaves exactly like var"]),
  q("What does optional chaining (?.) do?", ["Returns undefined instead of throwing when the target is null or undefined", "Chains promises together", "Marks properties as optional", "Skips falsy values in arrays"]),
  q("What does `Object.freeze(obj)` prevent?", ["Adding, removing, or changing the object's own properties", "Only adding new properties", "Only deleting properties", "Mutations of deeply nested objects"]),
];

const jsAdvanced: RawQuestion[] = [
  q("In what order do these print? console.log(1); setTimeout(() => console.log(2)); Promise.resolve().then(() => console.log(3)); console.log(4);", ["1, 4, 3, 2", "1, 2, 3, 4", "1, 4, 2, 3", "1, 3, 4, 2"]),
  q("After the current call stack clears, which queue runs first?", ["The microtask queue", "The macrotask queue", "They alternate randomly", "setTimeout callbacks"]),
  q("What does calling a generator function return?", ["An iterator object", "Its first yielded value", "A promise", "undefined"]),
  q("What is required of a WeakMap key?", ["It must be an object", "It must be a string", "It must be a number", "Any primitive value"]),
  q("What does `Function.prototype.bind` return?", ["A new function with `this` permanently bound", "The original function", "undefined", "A promise wrapping the function"]),
  q("Which pattern does `Object.create(proto)` implement?", ["Prototypal inheritance", "Classical inheritance", "Mixin composition", "Currying"]),
  q("What is the Temporal Dead Zone?", ["The time between entering a scope and a let/const being initialized", "A garbage collection pause", "The gap between two await calls", "Event loop idle time"]),
  q("What do Proxy objects allow you to do?", ["Intercept fundamental operations like property get and set", "Freeze objects permanently", "Create private class fields", "Run code in a separate sandbox"]),
  q("What does implementing `Symbol.iterator` enable?", ["Making an object iterable with for...of", "Private properties", "Automatic type coercion", "Web Worker messaging"]),
  q("How does `structuredClone` differ from `JSON.parse(JSON.stringify(x))`?", ["It supports Dates, Maps, Sets and circular references", "It is always slower", "It only clones arrays", "There is no difference"]),
  q("What is tail call optimization?", ["Reusing the current stack frame for a call in tail position", "Inlining small functions", "Caching return values", "Deferring calls until idle time"]),
  q("In `class A { #count = 0 }`, what is `#count`?", ["A truly private instance field", "A static field", "A protected field", "A symbol-keyed property"]),
  q("What does `Promise.allSettled` return?", ["An outcome for every promise, fulfilled or rejected", "Only the first fulfilled value", "A rejection on the first error", "Only the fulfilled values"]),
  q("What is debouncing?", ["Delaying execution until calls stop for a set time", "Running a function every animation frame", "Batching DOM writes", "Caching function results"]),
  q("Currying transforms f(a, b, c) into what form?", ["f(a)(b)(c)", "f([a, b, c])", "f(c, b, a)", "An async function"]),
  q("Between two macrotasks, the event loop processes…", ["The entire microtask queue", "Exactly one microtask", "Rendering only", "Nothing"]),
  q("What happens after `Object.defineProperty(obj, 'x', { enumerable: false })`?", ["x is hidden from for...in and Object.keys", "x becomes read-only", "x is deleted", "Accessing x throws"]),
  q("What is memoization?", ["Caching a function's results keyed by its arguments", "Minifying source code", "Precompiling regular expressions", "Freezing objects for safety"]),
  q("When does an object become eligible for garbage collection?", ["When no remaining references point to it", "When you call delete on it", "When it is set to 0", "When its closure ends"]),
  q("What is the difference between for...in and for...of?", ["for...in iterates keys, for...of iterates values", "They are identical", "for...of works only on plain objects", "for...in is asynchronous"]),
  q("What does `async function f() { return 1 }` return when called?", ["A promise resolving to 1", "The number 1", "undefined", "A promise resolving to undefined"]),
  q("What does `Reflect.ownKeys(obj)` include that `Object.keys` does not?", ["Non-enumerable and symbol keys", "Inherited keys", "Only string keys", "Method names only"]),
  q("What is a race condition in asynchronous JavaScript?", ["When the outcome depends on unpredictable completion order", "When two loops run together", "A CPU-bound stall", "A rejected promise chain"]),
  q("When do `requestAnimationFrame` callbacks run?", ["Right before the next repaint", "Every 100 milliseconds", "After every microtask", "Only when the tab is idle"]),
];

/* ------------------------------------------------------------------ */
/* TypeScript — 4 Beginner, 3 Intermediate, 3 Advanced (10 quizzes)    */
/* ------------------------------------------------------------------ */

const tsBeginner: RawQuestion[] = [
  q("Which syntax annotates a variable as a string?", ["let s: string", "let s = string", "string s", "let s -> string"]),
  q("What does TypeScript compile to?", ["JavaScript", "Bytecode", "WebAssembly", "Machine code"]),
  q("Which type allows a variable to hold any value without checks?", ["any", "void", "never", "null"]),
  q("How do you declare an array of numbers?", ["number[]", "array<int>", "num[]", "[number]"]),
  q("What is the `interface` keyword used for?", ["Describing the shape of an object", "Creating a class instance", "Importing modules", "Writing loops"]),
  q("Which type represents the absence of a return value?", ["void", "null", "empty", "none"]),
  q("What does `let x: number | string` mean?", ["x can be a number or a string", "x is both types at once", "x is invalid syntax", "x is implicitly any"]),
  q("What file extension do plain TypeScript files use?", [".ts", ".js", ".jsx", ".type"]),
  q("Optional properties in an interface are marked with which symbol?", ["?", "!", "*", "~"]),
  q("What is a tuple in TypeScript?", ["A fixed-length array with a known type per position", "Any array", "A key-value map", "An enum member"]),
  q("Which command compiles TypeScript files?", ["tsc", "node", "npm ts", "tsx build"]),
  q("What does `enum` define?", ["A named set of constant values", "A loop construct", "A generic type", "A promise"]),
  q("What does type inference mean?", ["The compiler deduces types automatically", "You must annotate every value", "Types are checked at runtime", "Types are removed from output"]),
  q("What is the type of the value `true`?", ["boolean", "bool", "Boolean object", "bit"]),
  q("What does `readonly` on a property mean?", ["It cannot be reassigned after creation", "It is private", "It is static", "It is optional"]),
  q("Which is a valid function type annotation?", ["(a: number) => number", "function<number>", "num f(num)", "fn(a): num"]),
  q("What does enabling `strict` in tsconfig do?", ["Turns on a family of stricter type checks", "Makes builds faster", "Minifies output", "Enables JSX"]),
  q("How do you give a typed parameter a default value?", ["function f(x: number = 5)", "function f(x = number 5)", "f(x := 5)", "f(number x default 5)"]),
  q("What is the `unknown` type?", ["A type-safe counterpart of any", "Exactly the same as any", "A runtime error type", "An empty object type"]),
  q("Union types are combined with which symbol?", ["|", "&", "+", "/"]),
  q("What is the return type of a function that never returns?", ["never", "void", "null", "undefined"]),
  q("Type aliases are created with which keyword?", ["type", "alias", "def", "typedef"]),
  q("What does the `as` keyword do?", ["Performs a type assertion", "Deletes a type", "Renames an import only", "Labels a loop"]),
  q("What is tsconfig.json used for?", ["Configuring the TypeScript compiler", "Storing dependencies", "Defining routes", "Bundling assets"]),
];

const tsIntermediate: RawQuestion[] = [
  q("What does `Partial<T>` do?", ["Makes all properties of T optional", "Removes all properties", "Makes all properties readonly", "Picks a subset of properties"]),
  q("What does `Pick<T, K>` create?", ["A type with only the keys K from T", "A union of T and K", "An intersection type", "An array of T"]),
  q("What is a generic?", ["A reusable type parameterized over other types", "A global variable", "An alias for any", "A runtime cast"]),
  q("What does `keyof T` produce?", ["A union of T's property names", "An array of T's values", "A class", "An interface"]),
  q("What does `Record<string, number>` describe?", ["An object with string keys and number values", "A tuple of two values", "A database row", "A Map instance"]),
  q("Intersection types use which symbol?", ["&", "|", "+", "^"]),
  q("What is a type guard?", ["A runtime check that narrows a type", "A linter rule", "A compiler flag", "A decorator"]),
  q("What does `Omit<T, K>` do?", ["Removes the keys K from T", "Adds the keys K to T", "Renames keys in T", "Makes keys optional"]),
  q("What does `readonly string[]` prevent?", ["Calling mutating methods like push", "Reading elements", "Iterating the array", "Indexing into the array"]),
  q("The `in` operator in a conditional narrows a type by…", ["Checking property existence", "Comparing values", "Checking typeof", "Checking the class"]),
  q("What is declaration merging?", ["Multiple declarations with the same name combine into one", "Merging two source files", "Combining import statements", "Extending a class"]),
  q("What does the non-null assertion `x!` tell the compiler?", ["x is not null or undefined here", "x is optional", "x is of type any", "x is frozen"]),
  q("What does `typeof` do when used in a type position?", ["Extracts the type of a value", "Runs a runtime check", "Converts to string", "Creates an enum"]),
  q("What do literal types allow?", ["Restricting a value to exact strings or numbers", "Only class instances", "Only arrays", "Runtime validation"]),
  q("What is `Required<T>`?", ["A type where every optional property becomes required", "A type with optionals removed entirely", "A readonly version of T", "A runtime validator"]),
  q("How do function overloads work in TypeScript?", ["Multiple call signatures with a single implementation", "Multiple function bodies", "Runtime dispatch by type", "Compiler macros"]),
  q("Before using an `unknown` value you must…", ["Narrow it or assert its type", "Do nothing special", "JSON-parse it", "Clone it"]),
  q("What does the `satisfies` operator do?", ["Checks a value matches a type without changing its inferred type", "Casts the value to the type", "Freezes the value", "Imports the type"]),
];

const tsAdvanced: RawQuestion[] = [
  q("What form do conditional types take?", ["T extends U ? X : Y", "if T then X else Y", "T ? U", "switch (T)"]),
  q("What does the `infer` keyword do?", ["Introduces a type variable inside a conditional type", "Runs type inference at runtime", "Imports a type", "Infers variable values"]),
  q("Mapped types iterate over what?", ["The keys of a type via [K in keyof T]", "Array elements", "Class methods", "Module exports"]),
  q("What does `ReturnType<F>` extract?", ["The return type of function type F", "The parameter types", "The this type", "The generic constraints"]),
  q("What are template literal types?", ["String types built from `${}` patterns", "Runtime template engines", "JSX string props", "Regex-based types"]),
  q("Distributive conditional types distribute over…", ["Each member of a union", "Intersections", "Tuples", "Object keys"]),
  q("What does `as const` do?", ["Narrows a value to readonly literal types", "Declares a runtime constant", "Freezes the object at runtime", "Creates an enum"]),
  q("In function types, parameter positions are checked…", ["Contravariantly", "Covariantly", "Always bivariantly", "Invariantly"]),
  q("What is the branded (nominal) type technique?", ["Adding a unique phantom property to distinguish structurally identical types", "Using enums for ids", "Using any with comments", "Tagging values at runtime"]),
  q("What happens to `never` inside a union type?", ["It disappears — the union absorbs it", "It widens the union", "It causes an error", "It becomes undefined"]),
  q("What does `declare module` do?", ["Describes types for an external module", "Creates a runtime module", "Bundles code", "Exports JSON"]),
  q("Deeply recursive types require what care?", ["Indirection or depth limits to avoid recursion errors", "Nothing special", "Runtime guards", "Class decorators"]),
  q("What is `unique symbol` used for?", ["Typing one specific symbol constant", "Any symbol value", "Guaranteeing runtime uniqueness", "Garbage collection hints"]),
  q("What does `Parameters<F>` yield?", ["A tuple of F's parameter types", "An array of parameter names", "The number of parameters", "The this parameter"]),
  q("What does the flag `noUncheckedIndexedAccess` add?", ["undefined to every indexed access result", "Faster array indexing", "Runtime bounds checks", "Automatic array freezing"]),
  q("The TypeScript type system is…", ["Turing complete via conditional and recursive types", "Unable to express recursion", "Runtime evaluated", "Limited to unions"]),
  q("What is declaration emit (.d.ts files)?", ["Type-only output describing a module's public API", "Minified JavaScript", "Source maps", "Test stubs"]),
  q("What do assertion functions (`asserts x is T`) do?", ["Narrow a type after a runtime check succeeds", "Always throw errors", "Work at compile time only", "Replace try/catch blocks"]),
];

/* ------------------------------------------------------------------ */
/* Python — 4 Beginner, 3 Intermediate, 3 Advanced (10 quizzes)        */
/* ------------------------------------------------------------------ */

const pyBeginner: RawQuestion[] = [
  q("How do you print text in Python?", ["print(\"hi\")", "echo \"hi\"", "console.log(\"hi\")", "printf(\"hi\")"]),
  q("Which symbol starts a comment in Python?", ["#", "//", "/*", "--"]),
  q("How do you create a list?", ["[1, 2, 3]", "(1, 2, 3)", "{1, 2, 3}", "<1, 2, 3>"]),
  q("What does `len(\"hello\")` return?", ["5", "4", "6", "An error"]),
  q("Which keyword defines a function?", ["def", "function", "fn", "func"]),
  q("What is the result of `7 // 2`?", ["3", "3.5", "4", "2"]),
  q("Which of these types is immutable?", ["tuple", "list", "dict", "set"]),
  q("How does an if statement start in Python?", ["if x > 5:", "if (x > 5) {", "if x > 5 then", "when x > 5:"]),
  q("What type does `input()` always return?", ["str", "int", "float", "bytes"]),
  q("Which method adds an item to the end of a list?", ["append()", "push()", "add()", "insert_end()"]),
  q("What is the boolean value of an empty list?", ["False", "True", "None", "An error"]),
  q("How do you check the type of a variable?", ["type(x)", "typeof x", "x.type", "gettype(x)"]),
  q("What does `range(3)` produce?", ["0, 1, 2", "1, 2, 3", "0, 1, 2, 3", "Just 3"]),
  q("Dictionary values are accessed by…", ["Key", "Index position", "Insertion order", "Pointer"]),
  q("Which operator performs exponentiation?", ["**", "^", "^^", "//"]),
  q("Which keyword exits a loop immediately?", ["break", "stop", "exit", "end"]),
  q("How do you convert the string \"10\" to an integer?", ["int(\"10\")", "str(10)", "float(\"10\") only", "parse(\"10\")"]),
  q("What does `\"abc\".upper()` return?", ["\"ABC\"", "\"abc\"", "\"Abc\"", "An error"]),
  q("How is an f-string written?", ["f\"Hello {name}\"", "\"Hello {name}\".f", "format`Hello`", "$\"Hello {name}\""]),
  q("Which statement imports a module?", ["import math", "include math", "using math", "require math"]),
  q("What is `None`?", ["The absence of a value", "The number zero", "An empty string", "The same as False"]),
  q("List indexes start at…", ["0", "1", "-1", "It depends on the list"]),
  q("What does the slice `arr[1:3]` return?", ["Elements at index 1 and 2", "Elements at index 1 through 3", "The first three elements", "The last two elements"]),
  q("Which loop iterates directly over items?", ["for item in items:", "for i = 0 to n", "foreach(items)", "while item of items"]),
];

const pyIntermediate: RawQuestion[] = [
  q("Which of these is a list comprehension?", ["[x * 2 for x in nums]", "list(x * 2)", "map[x * 2]", "for x in nums: x * 2"]),
  q("What does `*args` allow in a function signature?", ["A variable number of positional arguments", "Keyword-only arguments", "Pointer arguments", "Async arguments"]),
  q("What is a lambda?", ["An anonymous single-expression function", "A class shortcut", "A decorator", "A module alias"]),
  q("What does `d.get('k', 0)` return?", ["The value for 'k', or 0 if missing", "Always 0", "A KeyError", "Always None"]),
  q("What does `with open(...) as f:` guarantee?", ["The file is closed automatically", "Faster file IO", "Binary mode reading", "An exclusive file lock"]),
  q("What is the output of `bool(\"False\")`?", ["True", "False", "None", "An error"]),
  q("What does `enumerate()` provide while looping?", ["Index and value pairs", "Values only", "Sorted items", "Reversed items"]),
  q("Sets are most useful for…", ["Unique membership and fast lookups", "Keeping insertion order", "Key-value storage", "Stack operations"]),
  q("What is a decorator?", ["A function that wraps and modifies another function", "A class attribute", "A special comment", "A type hint"]),
  q("What does `**kwargs` collect?", ["Keyword arguments into a dict", "Positional arguments into a tuple", "Global variables", "Default values"]),
  q("In try/except/finally, when does finally run?", ["Always, error or not", "Only when an error occurs", "Only on success", "Never automatically"]),
  q("What does using `yield` make a function?", ["A generator", "Asynchronous", "Recursive", "Cached"]),
  q("`copy.copy()` performs which kind of copy?", ["A shallow copy of the outer object only", "A deep recursive copy", "No copy — just a reference", "A byte-level clone"]),
  q("What is `if __name__ == \"__main__\":` used for?", ["Running code only when the file is executed directly", "Speeding up imports", "Required boilerplate syntax", "Defining the main class"]),
  q("What does `zip([1, 2], [3, 4])` yield?", ["(1, 3) and (2, 4)", "(1, 2) and (3, 4)", "[1, 2, 3, 4]", "An error"]),
  q("What does `sorted(data, key=len)` do?", ["Sorts elements by their length", "Sorts in descending order", "Sorts the list in place", "Sorts numbers only"]),
  q("What is the GIL?", ["A lock letting one thread run Python bytecode at a time", "The garbage collector", "The import loader", "A JIT compiler"]),
  q("The modern preferred string formatting style is…", ["f-strings", "% formatting", "String concatenation", "Template tags"]),
];

const pyAdvanced: RawQuestion[] = [
  q("What are dunder (magic) methods?", ["Special __methods__ that customize object behavior", "Private helper methods", "C extension hooks", "Async lifecycle hooks"]),
  q("What is the difference between __new__ and __init__?", ["__new__ creates the instance, __init__ initializes it", "They are identical", "__init__ creates the instance", "__new__ is deprecated"]),
  q("What is a metaclass?", ["The class of a class, controlling class creation", "Any base class", "An abstract class", "A mixin"]),
  q("Why do generators save memory?", ["They produce values lazily on demand", "They compress data", "They use C arrays internally", "They cache every result"]),
  q("What does `functools.lru_cache` do?", ["Memoizes function results", "Limits recursion depth", "Locks threads", "Logs function calls"]),
  q("Context managers implement which methods?", ["__enter__ and __exit__", "__open__ and __close__", "__start__ and __stop__", "__with__ only"]),
  q("What does `asyncio.gather` do?", ["Runs awaitables concurrently and collects their results", "Runs them strictly one by one", "Spawns OS threads", "Forks new processes"]),
  q("What is duck typing?", ["An object's behavior matters more than its declared type", "Strict compile-time typing", "Inheritance-based typing", "Type checking via decorators"]),
  q("What is `__slots__` used for?", ["Restricting attributes and reducing per-instance memory", "Making a class abstract", "Enabling pickling", "Adding dynamic methods"]),
  q("What does the walrus operator := do?", ["Assigns a value within an expression", "Compares object identity", "Unpacks tuples", "Merges dictionaries"]),
  q("How does multiprocessing sidestep the GIL?", ["Separate processes each get their own interpreter", "It uses green threads", "It disables the GIL", "It JIT-compiles hot loops"]),
  q("What is a descriptor?", ["An object with __get__/__set__ controlling attribute access", "A docstring format", "A type annotation", "A kind of metaclass"]),
  q("What is `abc.ABC` used for?", ["Defining abstract base classes", "Creating async classes", "Binding C libraries", "Auto-serialization"]),
  q("What does `itertools.chain` do?", ["Iterates several iterables as one sequence", "Zips iterables together", "Sorts lazily", "Parallelizes loops"]),
  q("Python's Method Resolution Order uses which algorithm?", ["C3 linearization", "Depth-first search only", "Breadth-first search only", "Alphabetical ordering"]),
  q("What is monkey patching?", ["Modifying classes or modules at runtime", "Writing C extensions", "Static type checking", "Pinning dependency versions"]),
  q("What do dataclasses auto-generate from fields?", ["__init__, __repr__, and __eq__", "Database ORM mappings", "JSON parsers", "Thread pools"]),
  q("What does the `global` keyword inside a function do?", ["Binds a name to the module-level variable", "Creates a constant", "Exports the variable", "Locks the variable"]),
];

/* ------------------------------------------------------------------ */
/* Go — 4 Beginner, 3 Intermediate, 3 Advanced (10 quizzes)            */
/* ------------------------------------------------------------------ */

const goBeginner: RawQuestion[] = [
  q("Which operator declares and initializes a variable with an inferred type?", [":=", "let", "def", "auto"]),
  q("How do you declare a function in Go?", ["func add(a int, b int) int", "function add()", "def add():", "fn add()"]),
  q("What is the entry point of a Go program?", ["func main() in package main", "init() in any package", "start()", "run()"]),
  q("Which keyword brings in other packages?", ["import", "include", "require", "using"]),
  q("What does `fmt.Println` do?", ["Prints a line to standard output", "Formats a file on disk", "Logs errors only", "Reads user input"]),
  q("Every Go source file belongs to a…", ["package", "namespace", "class", "workspace"]),
  q("What is the zero value of an int?", ["0", "nil", "undefined", "-1"]),
  q("How do slices differ from arrays?", ["Slices are dynamically-sized views over arrays", "Slices are fixed length", "Slices store only strings", "Slices cannot grow"]),
  q("Which loop construct exists in Go?", ["for only", "while", "do-while", "a foreach keyword"]),
  q("How are constants declared?", ["const Pi = 3.14", "constant Pi = 3.14", "final Pi = 3.14", "let Pi = 3.14"]),
  q("What does `len(s)` return for a slice?", ["The number of elements", "The capacity", "The size in bytes", "A pointer"]),
  q("Exported identifiers in Go must start with…", ["An uppercase letter", "An underscore", "The export keyword", "An @ symbol"]),
  q("What is Go's boolean type called?", ["bool", "boolean", "bit", "flag"]),
  q("What does `append(slice, v)` return?", ["A (possibly new) slice with v added", "Nothing", "An error", "The new index"]),
  q("Which declares a map from string to int?", ["map[string]int", "dict<string, int>", "{string: int}", "Map(string, int)"]),
  q("What is `nil` in Go?", ["The zero value for pointers, slices, maps and more", "The number zero", "An empty string", "The same as false"]),
  q("How are multiple return values written?", ["func f() (int, error)", "As tuples only", "Using out parameters", "Using exceptions"]),
  q("The blank identifier `_` is used to…", ["Discard a value you don't need", "Name global variables", "Comment out code", "Import a package twice"]),
  q("Which command compiles and runs a Go file?", ["go run main.go", "go exec main.go", "gorun main.go", "go start main.go"]),
  q("Strings in Go are…", ["Immutable", "Mutable in place", "Arrays of runes only", "Null-terminated"]),
  q("What does `:=` do inside a function?", ["Declares and assigns a new variable", "Reassigns an existing variable only", "Compares two values", "Declares a constant"]),
  q("Comments in Go use…", ["// and /* */", "# only", "-- only", "<!-- -->"]),
  q("How do you define a new struct type?", ["type Point struct { ... }", "struct Point { ... } alone", "class Point { ... }", "record Point { ... }"]),
  q("What does the go.mod file define?", ["The module path and its dependencies", "Build flags", "Test cases", "Documentation"]),
];

const goIntermediate: RawQuestion[] = [
  q("What starts a goroutine?", ["The go keyword before a function call", "The async keyword", "spawn()", "thread.New()"]),
  q("Channels are primarily used for…", ["Communication between goroutines", "File IO", "HTTP routing", "Logging"]),
  q("What does `defer` do?", ["Schedules a call to run when the surrounding function returns", "Delays by a duration", "Runs the call asynchronously", "Suppresses errors"]),
  q("A send on an unbuffered channel blocks until…", ["A receiver is ready", "The buffer fills", "A timeout expires", "Garbage collection runs"]),
  q("The idiomatic Go error-handling style is…", ["Returning error values and checking them", "try/catch blocks", "Exceptions", "Panicking everywhere"]),
  q("What is a method receiver?", ["The value or pointer a method is bound to", "A channel argument", "A callback function", "An interface value"]),
  q("How are interfaces satisfied in Go?", ["Implicitly, by implementing the methods", "Explicitly with an implements keyword", "Through inheritance", "By manual registration"]),
  q("What does the select statement do?", ["Waits on multiple channel operations", "Queries a database", "Picks struct fields", "Filters slices"]),
  q("When do you need a pointer receiver?", ["When the method must modify the receiver", "Always", "Never", "Only for slices"]),
  q("What is sync.WaitGroup used for?", ["Waiting for a set of goroutines to finish", "Locking maps", "Timing out channels", "Pooling objects"]),
  q("What does `cap(slice)` return?", ["The capacity of the underlying array segment", "The length", "The size in bytes", "A pointer"]),
  q("recover() only works when called…", ["Inside a deferred function", "Anywhere in the program", "In func main only", "Inside a goroutine only"]),
  q("What happens when you read from a nil map?", ["It is safe and returns the zero value", "It panics", "It fails to compile", "The behavior is undefined"]),
  q("Closing a channel signals that…", ["No more values will be sent on it", "An error occurred", "The GC should run", "Receivers must restart"]),
  q("The empty interface (any) can hold…", ["Values of any type", "Only structs", "Only pointers", "Nothing"]),
  q("Struct embedding provides…", ["Composition with promoted fields and methods", "Classical inheritance", "Generics", "Reflection"]),
  q("context.Context is mainly used for…", ["Cancellation, deadlines and request-scoped values", "Logging", "Configuration files", "URL routing"]),
  q("What does `go vet` do?", ["Reports suspicious constructs in code", "Formats source files", "Runs the test suite", "Builds binaries"]),
];

const goAdvanced: RawQuestion[] = [
  q("How are generics written in Go?", ["Type parameters in square brackets, e.g. func F[T any]", "Templates with angle brackets", "Interfaces only", "Compiler macros"]),
  q("What commonly causes a goroutine leak?", ["A goroutine blocked forever on a channel nobody uses", "Too many CPU cores", "Large slices", "Misused defer"]),
  q("How do you enable the race detector?", ["go test -race", "go run --parallel", "GOMAXPROCS=1", "go race"]),
  q("sync.RWMutex differs from sync.Mutex by allowing…", ["Multiple concurrent readers", "Multiple concurrent writers", "No locking at all", "Async lock acquisition"]),
  q("What is escape analysis?", ["The compiler deciding whether values live on the heap or stack", "Garbage collector tuning", "Race detection", "Function inlining"]),
  q("The worker pool pattern uses…", ["A fixed set of goroutines consuming from a shared channel", "One goroutine per task", "Raw OS threads", "Busy-wait loops"]),
  q("What does unsafe.Pointer allow?", ["Arbitrary pointer conversions outside the type system", "Faster map access", "Manual GC control", "Generic functions"]),
  q("What does GOMAXPROCS control?", ["How many OS threads execute Go code simultaneously", "The number of goroutines allowed", "GC frequency", "Channel buffer sizes"]),
  q("What does reflect.TypeOf return?", ["Runtime type information for a value", "A compile-time error", "A generic constraint", "An interface table"]),
  q("Channel direction types like `chan<- int` express…", ["Send-only or receive-only constraints", "Buffer sizes", "Priorities", "Timeouts"]),
  q("What does sync.Once guarantee?", ["A function runs exactly once", "Goroutine ordering", "Mutex fairness", "GC safety"]),
  q("To safely share data between goroutines you need…", ["Synchronization that establishes a happens-before relationship", "Volatile variables", "Atomic strings", "Nothing special"]),
  q("What is iota used for?", ["Auto-incrementing values in const blocks", "Random number generation", "Loop indexing", "Interface naming"]),
  q("errors.Is and errors.As are used to…", ["Inspect wrapped error chains", "Create new errors", "Trigger panics", "Format log output"]),
  q("pprof is Go's tool for…", ["Profiling CPU, memory and goroutines", "Package management", "Code formatting", "Dependency auditing"]),
  q("A struct containing a mutex should be passed by…", ["Pointer, to avoid copying the lock", "Value, for safety", "Channel only", "Global variable"]),
  q("What does the go:embed directive do?", ["Embeds files into the binary at compile time", "Inlines functions", "Links C code", "Compresses assets"]),
  q("The sync/atomic package provides…", ["Lock-free primitive synchronization operations", "GC hints", "Faster channels", "Runtime generics"]),
];

/* ------------------------------------------------------------------ */
/* Assemble all 42 quizzes                                             */
/* ------------------------------------------------------------------ */

export const QUIZZES: Quiz[] = [
  ...buildQuizzes("javascript", "Beginner", jsBeginner),
  ...buildQuizzes("javascript", "Intermediate", jsIntermediate),
  ...buildQuizzes("javascript", "Advanced", jsAdvanced),
  ...buildQuizzes("typescript", "Beginner", tsBeginner),
  ...buildQuizzes("typescript", "Intermediate", tsIntermediate),
  ...buildQuizzes("typescript", "Advanced", tsAdvanced),
  ...buildQuizzes("python", "Beginner", pyBeginner),
  ...buildQuizzes("python", "Intermediate", pyIntermediate),
  ...buildQuizzes("python", "Advanced", pyAdvanced),
  ...buildQuizzes("golang", "Beginner", goBeginner),
  ...buildQuizzes("golang", "Intermediate", goIntermediate),
  ...buildQuizzes("golang", "Advanced", goAdvanced),
];

export function getQuizById(id: string): Quiz | undefined {
  return QUIZZES.find((quiz) => quiz.id === id);
}
