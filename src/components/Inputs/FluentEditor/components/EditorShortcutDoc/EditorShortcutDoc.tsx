import React from "react"
import { tokens } from "@fluentui/react-components"

const cell: React.CSSProperties = { padding: "8px", border: `1px solid ${tokens.colorNeutralStroke2}` }
const shadedCell: React.CSSProperties = { ...cell, backgroundColor: tokens.colorNeutralBackground3 }

export function EditorShortcutDoc() {
  return (
    <div style={{ maxWidth: "500px" }}>
      <h2>Editor Shortcut</h2>
      <p>
        Editor shortcut is a feature that allows you to define a set of key combinations to execute a specific command.
        Editor has a set of built-in shortcut commands that you can use while editing text
      </p>
      <p>
        The following is a list of built-in shortcut commands:
      </p>
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th style={shadedCell}>Shortcut</th>
            <th style={shadedCell}>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={cell}><code>Ctrl + B</code></td>
            <td style={cell}>Bold text</td>
          </tr>
          <tr>
            <td style={shadedCell}><code>Ctrl + I</code></td>
            <td style={shadedCell}>Italic text</td>
          </tr>
          <tr>
            <td style={cell}><code>Ctrl + U</code></td>
            <td style={cell}>Underline text</td>
          </tr>
          <tr>
            <td style={shadedCell}><code>Ctrl + Space</code></td>
            <td style={shadedCell}>Clear format</td>
          </tr>
          <tr>
            <td style={cell}><code>Ctrl + Z</code></td>
            <td style={cell}>Undo</td>
          </tr>
          <tr>
            <td style={shadedCell}><code>Ctrl + Y</code></td>
            <td style={shadedCell}>Undo</td>
          </tr>
          <tr>
            <td style={cell}><code>Ctrl + Shift + Z</code></td>
            <td style={cell}>Redo (Windows)</td>
          </tr>
          <tr>
            <td style={shadedCell}><code>Command + Shift + Z</code></td>
            <td style={shadedCell}>Redo (MacOS)</td>
          </tr>
          <tr>
            <td style={cell}><code>Ctrl + . (dot)</code></td>
            <td style={cell}>Bullet list</td>
          </tr>
          <tr>
            <td style={shadedCell}><code>Ctrl + / (slash)</code></td>
            <td style={shadedCell}>Numbering list</td>
          </tr>
          <tr>
            <td style={cell}><code>Ctrl + Shift + &gt;</code></td>
            <td style={cell}>Increase font size</td>
          </tr>
          <tr>
            <td style={shadedCell}><code>Ctrl + Shift + &lt;</code></td>
            <td style={shadedCell}>Decrease font size</td>
          </tr>
          <tr>
            <td style={cell}><code>Ctrl + ]</code></td>
            <td style={cell}>Indent list</td>
          </tr>
          <tr>
            <td style={shadedCell}><code>Ctrl + [</code></td>
            <td style={shadedCell}>Outdent list</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}