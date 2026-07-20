function getFunctionName(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '') || 'myFunction'
}

function getPascalName(text) {
  return text
    .split(/[^a-z0-9]+/i)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('') || 'MyComponent'
}

function escapeString(str) {
  return str.replace(/['"]/g, '\\$&').replace(/\\/g, '\\\\')
}

export function generateCodeTemplate(prompt, lang) {
  const fnName = getFunctionName(prompt)
  const pascalName = getPascalName(prompt)
  const safePrompt = escapeString(prompt)

  const templates = {
    javascript: [
      '// ' + safePrompt,
      'function ' + fnName + '() {',
      '  console.log("' + safePrompt + '");',
      '  return {',
      '    success: true,',
      '    message: "Operation completed"',
      '  };',
      '}',
      '',
      'export default ' + fnName + ';'
    ].join('\n'),

    python: [
      '# ' + safePrompt,
      'def ' + fnName + '():',
      '    print("' + safePrompt + '")',
      '    return {',
      '        "success": True,',
      '        "message": "Operation completed"',
      '    }',
      '',
      'if __name__ == "__main__":',
      '    ' + fnName + '()'
    ].join('\n'),

    vue: [
      '<template>',
      '  <div class="' + fnName + '">',
      '    <h2>{{ title }}</h2>',
      '    <p>{{ description }}</p>',
      '  </div>',
      '</template>',
      '',
      '<script setup>',
      'import { ref } from "vue"',
      'const title = ref("' + safePrompt + '")',
      'const description = ref("Vue Component")',
      '</script>',
      '',
      '<style scoped>',
      '.' + fnName + ' {',
      '  padding: 20px;',
      '}',
      '</style>'
    ].join('\n'),

    react: [
      'import { useState } from "react";',
      '',
      'function ' + pascalName + '() {',
      '  const [data, setData] = useState(null);',
      '  const handleClick = () => {',
      '    setData("' + safePrompt + '");',
      '  };',
      '  return (',
      '    <div className="' + fnName + '">',
      '      <h2>' + pascalName + '</h2>',
      '      <button onClick={handleClick}>Execute</button>',
      '      {data && <p>{data}</p>}',
      '    </div>',
      '  );',
      '}',
      '',
      'export default ' + pascalName + ';'
    ].join('\n'),

    java: [
      'public class ' + pascalName + ' {',
      '    public static void main(String[] args) {',
      '        System.out.println("' + safePrompt + '");',
      '        ' + fnName + '();',
      '    }',
      '    public static void ' + fnName + '() {',
      '        System.out.println("Operation completed");',
      '    }',
      '}'
    ].join('\n'),

    go: [
      'package main',
      '',
      'import "fmt"',
      '',
      'func ' + fnName + '() {',
      '    fmt.Println("' + safePrompt + '")',
      '}',
      '',
      'func main() {',
      '    ' + fnName + '()',
      '}'
    ].join('\n')
  }

  return templates[lang] || templates.javascript
}