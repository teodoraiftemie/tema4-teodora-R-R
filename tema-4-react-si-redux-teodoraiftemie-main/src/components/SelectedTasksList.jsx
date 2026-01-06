import React from 'react'
// TODO-START: importă hook-urile Redux și acțiunea pentru deselect
// TODO-END: importă hook-urile Redux și acțiunea pentru deselect

function SelectedTasksList() {
  // TODO-START: citește task-urile și selecțiile din store
  // TODO-END: citește task-urile și selecțiile din store

  // TODO-START: obține dispatch
  // TODO-END: obține dispatch

  // TODO-START: construiește lista de task-uri selectate
  // TODO-END: construiește lista de task-uri selectate

  if (selectedTasks.length === 0) {
    return <p>Niciun task selectat</p>
  }

  return (
    <ul>
      {selectedTasks.map(task => (
        <li key={task.id}>
          <span>{task.title}</span>
          {' '}
          {/* TODO-START: buton pentru deselectarea unui task din lista de selecții */}
          {/* TODO-END: buton pentru deselectarea unui task din lista de selecții */}
        </li>
      ))}
    </ul>
  )
}

export default SelectedTasksList
