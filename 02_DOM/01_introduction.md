📘 Introduction of DOM (Document Object Model)
The DOM (Document Object Model) is a programming interface for web documents. It represents the structure of a webpage as a tree of objects where:

Each HTML tag is an object.

Elements can be accessed and manipulated using programming languages like JavaScript.

In simple terms, the DOM allows you to read, change, add, or delete HTML elements dynamically through scripts.

For example:
``` bash 
// Get the element with id "myId"
<p id="demo">Hello!</p>
<script>
  document.getElementById("demo").innerText = "Hello from DOM!";
</script>

```



✅ Key Points of DOM

| Key Point                        | Description                                                                  |
| -------------------------------- | ---------------------------------------------------------------------------- |
| 1. **Tree Structure**            | DOM represents the document as a tree of nodes (elements, text, attributes). |
| 2. **Dynamic Interaction**       | You can update or delete content without reloading the page.                 |
| 3. **Language-Independent**      | DOM can be used with many languages, though JavaScript is the most common.   |
| 4. **API for HTML & XML**        | Works with both HTML and XML documents.                                      |
| 5. **Events Handling**           | DOM supports events like `click`, `mouseover`, `change`, etc.                |
| 6. **Access Methods**            | You can access elements using methods like:                                  |
|                                  | - `getElementById()`                                                         |
|                                  | - `getElementsByClassName()`                                                 |
|                                  | - `querySelector()`                                                          |
| 7. **Live Document View**        | Changes made via DOM are immediately reflected on the page.                  |
| 8. **Parent-Child Relationship** | Elements are nested like parent and child in a hierarchy.                    |
