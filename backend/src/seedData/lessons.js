// Seed data for initial lessons
const lessonsData = [
  {
    title: "Introduction to HTML",
    description: "Learn the basics of HTML and create your first web page",
    category: "HTML",
    level: "Beginner",
    order: 1,
    duration: 20,
    content: `HTML (HyperText Markup Language) is the standard markup language for creating web pages.

## What is HTML?
HTML is the standard markup language for Web pages. With HTML you can create your own Website. HTML is easy to learn - You will enjoy it!

## What is an HTML Element?
An HTML element is defined by a start tag, some content, and an end tag:
- Start tag: <tagname>
- Content: This is the content
- End tag: </tagname>

## Basic HTML Structure
Every HTML document should start with a <!DOCTYPE> declaration, followed by the <html> element, which contains <head> and <body> elements.

Key Elements:
- <!DOCTYPE html> - Defines the document type
- <html> - Root element
- <head> - Contains metadata
- <title> - Page title
- <body> - Contains visible content`,
    codeExamples: [
      {
        title: "Basic HTML Document",
        code: `<!DOCTYPE html>
<html>
<head>
  <title>Page Title</title>
</head>
<body>
  <h1>Hello World</h1>
  <p>This is my first web page.</p>
</body>
</html>`,
        language: "html",
        explanation: "This is the basic structure of an HTML document. The <!DOCTYPE> tells the browser this is HTML5. The <html> element wraps everything. The <head> contains metadata, and the <body> contains visible content."
      },
      {
        title: "Common HTML Elements",
        code: `<h1>Heading 1</h1>
<h2>Heading 2</h2>
<p>This is a paragraph.</p>
<strong>This text is bold</strong>
<em>This text is italic</em>
<a href="https://www.example.com">This is a link</a>
<img src="image.jpg" alt="Description">
<ul>
  <li>List item 1</li>
  <li>List item 2</li>
</ul>`,
        language: "html",
        explanation: "Common HTML elements include headings, paragraphs, emphasis, links, images, and lists. Each element has a specific purpose for structuring content."
      }
    ],
    exercises: [
      {
        question: "Create a basic HTML page",
        instructions: "Create an HTML document with a title, heading, and two paragraphs. The heading should say 'Welcome' and the paragraphs should contain some introductory text.",
        starterCode: `<!DOCTYPE html>
<html>
<head>
  <title>My Page</title>
</head>
<body>
  <!-- Add your content here -->
</body>
</html>`,
        solution: `<!DOCTYPE html>
<html>
<head>
  <title>My Page</title>
</head>
<body>
  <h1>Welcome</h1>
  <p>This is my first paragraph about HTML.</p>
  <p>HTML is used to structure web content.</p>
</body>
</html>`,
        hints: [
          "Use <h1> for the heading",
          "Use <p> for paragraphs",
          "Remember to close all tags"
        ]
      }
    ]
  },
  {
    title: "HTML Forms and Input",
    description: "Master HTML forms and user input elements",
    category: "HTML",
    level: "Beginner",
    order: 2,
    duration: 25,
    content: `HTML forms are used to collect user input. Forms contain form elements that allow users to enter information.

## HTML Form Elements
- <form> - Defines an HTML form
- <input> - Defines an input field
- <textarea> - Defines a multiline input field
- <select> - Defines a dropdown list
- <button> - Defines a button

## Input Types
- text - Single line text input
- email - Email input
- password - Password input (characters hidden)
- checkbox - Checkbox for multiple selections
- radio - Radio button for single selection
- submit - Submit button
- reset - Reset button`,
    codeExamples: [
      {
        title: "Basic Form",
        code: `<form action="/submit" method="POST">
  <label for="name">Name:</label>
  <input type="text" id="name" name="name" required>
  
  <label for="email">Email:</label>
  <input type="email" id="email" name="email" required>
  
  <button type="submit">Submit</button>
</form>`,
        language: "html",
        explanation: "This form has text and email inputs with labels. The 'required' attribute ensures fields must be filled before submission."
      }
    ],
    exercises: [
      {
        question: "Create a contact form",
        instructions: "Build a contact form with fields for name, email, phone, and a message textarea. Include a submit button.",
        starterCode: `<form>
  <!-- Add form elements here -->
</form>`,
        solution: `<form>
  <label for="name">Name:</label>
  <input type="text" id="name" name="name" required>
  
  <label for="email">Email:</label>
  <input type="email" id="email" name="email" required>
  
  <label for="phone">Phone:</label>
  <input type="tel" id="phone" name="phone">
  
  <label for="message">Message:</label>
  <textarea id="message" name="message" rows="5"></textarea>
  
  <button type="submit">Send</button>
</form>`,
        hints: [
          "Use <label> for accessibility",
          "Use appropriate input types",
          "Use required attribute for mandatory fields"
        ]
      }
    ]
  },
  {
    title: "CSS Basics and Selectors",
    description: "Learn CSS fundamentals and how to style HTML elements",
    category: "CSS",
    level: "Beginner",
    order: 1,
    duration: 20,
    content: `CSS (Cascading Style Sheets) is used to style and layout HTML elements.

## Three Ways to Insert CSS
1. External CSS - In a separate file
2. Internal CSS - In the <style> element
3. Inline CSS - In HTML element's style attribute

## CSS Selectors
- Element Selector - selects elements by tag name
- Class Selector - selects elements by class (.classname)
- ID Selector - selects unique elements by ID (#idname)
- Attribute Selector - selects elements by attribute

## CSS Properties
- color - Text color
- background-color - Background color
- font-size - Font size
- margin - Outer spacing
- padding - Inner spacing
- border - Border styling`,
    codeExamples: [
      {
        title: "Basic CSS Styling",
        code: `<style>
  /* Element selector */
  p {
    color: blue;
    font-size: 16px;
  }
  
  /* Class selector */
  .highlight {
    background-color: yellow;
  }
  
  /* ID selector */
  #header {
    background-color: navy;
    color: white;
    padding: 20px;
  }
</style>`,
        language: "css",
        explanation: "These selectors target different elements. Element selectors target all instances, class selectors target multiple elements, and ID selectors target unique elements."
      }
    ],
    exercises: [
      {
        question: "Style a paragraph and headings",
        instructions: "Create CSS rules to make h1 elements blue with 32px font, and paragraphs gray with 16px font. Add a class 'important' that makes text bold.",
        starterCode: `<style>
  /* Add your CSS here */
</style>

<h1>Heading</h1>
<p>Regular paragraph</p>
<p class="important">Important paragraph</p>`,
        solution: `<style>
  h1 {
    color: blue;
    font-size: 32px;
  }
  
  p {
    color: gray;
    font-size: 16px;
  }
  
  .important {
    font-weight: bold;
  }
</style>`,
        hints: [
          "Use element selectors for h1 and p",
          "Use class selector with a dot",
          "Use color property for text color"
        ]
      }
    ]
  },
  {
    title: "JavaScript Basics",
    description: "Introduction to JavaScript and variables",
    category: "JavaScript",
    level: "Beginner",
    order: 1,
    duration: 30,
    content: `JavaScript is a programming language that makes web pages interactive.

## Variables
Variables are containers for data values. You can declare variables using var, let, or const.

## Data Types
- String - "Hello" or 'World'
- Number - 42, 3.14
- Boolean - true, false
- Object - {name: "John", age: 30}
- Array - [1, 2, 3, 4, 5]
- Undefined - Variable without a value
- Null - Intentional absence of value

## Variable Declaration
- var - Old way (function-scoped)
- let - Modern way (block-scoped)
- const - Constant (cannot be changed)`,
    codeExamples: [
      {
        title: "Variable Declaration",
        code: `// String variable
let name = "Alice";

// Number variable
let age = 25;

// Boolean variable
let isStudent = true;

// Array
let fruits = ["apple", "banana", "orange"];

// Object
let person = {
  name: "Bob",
  age: 30,
  city: "New York"
};

console.log(name);
console.log(fruits[0]);
console.log(person.city);`,
        language: "javascript",
        explanation: "This shows how to declare different types of variables. Use let for variables and const for constants. Arrays and objects store multiple values."
      }
    ],
    exercises: [
      {
        question: "Create variables for a person",
        instructions: "Create variables for a person's name, age, email, and a list of hobbies. Then log each variable to the console.",
        starterCode: `// Declare variables here

// Log variables here`,
        solution: `// Declare variables
let name = "John";
let age = 25;
let email = "john@example.com";
let hobbies = ["reading", "coding", "gaming"];

// Log variables
console.log(name);
console.log(age);
console.log(email);
console.log(hobbies);`,
        hints: [
          "Use let to declare variables",
          "Use different data types",
          "Use console.log() to display values"
        ]
      }
    ]
  },
  {
    title: "Python Introduction",
    description: "Get started with Python programming",
    category: "Python",
    level: "Beginner",
    order: 1,
    duration: 25,
    content: `Python is a versatile programming language known for its simple and readable syntax.

## Python Basics
- Variables don't need type declaration
- Indentation is used for blocks
- Comments use #
- Strings can use single or double quotes

## Data Types
- str - String "Hello"
- int - Integer 42
- float - Float 3.14
- bool - Boolean True or False
- list - List [1, 2, 3]
- dict - Dictionary {"name": "John"}

## Print and Input
- print() - Display output
- input() - Get user input`,
    codeExamples: [
      {
        title: "Python Variables and Print",
        code: `# Variables
name = "Alice"
age = 25
height = 5.7
is_student = True

# Print variables
print(name)
print(age)
print(height)
print(is_student)

# Print with text
print("My name is " + name)
print("I am " + str(age) + " years old")`,
        language: "python",
        explanation: "Python variables don't need explicit type declaration. The print() function displays output. Use str() to convert numbers to strings for concatenation."
      }
    ],
    exercises: [
      {
        question: "Create a simple Python program",
        instructions: "Write a Python program that stores your favorite book, author, and year published. Print each value with a descriptive label.",
        starterCode: `# Declare variables

# Print information`,
        solution: `# Declare variables
book = "The Great Gatsby"
author = "F. Scott Fitzgerald"
year = 1925

# Print information
print("Book: " + book)
print("Author: " + author)
print("Year: " + str(year))`,
        hints: [
          "Assign values to variables",
          "Use print() to display output",
          "Remember to convert numbers to strings when concatenating"
        ]
      }
    ]
  }
];

// Export for use in seed script
module.exports = lessonsData;
