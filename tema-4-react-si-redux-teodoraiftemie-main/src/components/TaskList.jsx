import React from 'react'
// TODO-START: importă hook-urile Redux și acțiunile pentru selecție
// TODO-END: importă hook-urile Redux și acțiunile pentru selecție

function TaskList() {
  // TODO-START: citește task-urile și selecțiile din store
  // TODO-END: citește task-urile și selecțiile din store

  // TODO-START: obține dispatch din Redux
  // TODO-END: obține dispatch din Redux

  // TODO-START: implementează handlerele pentru select/deselect
  // TODO-END: implementează handlerele pentru select/deselect

  return (
    <ul>
      {tasks.map(task => {
        const isSelected = selectedIds.includes(task.id)

        return (
          <li key={task.id}>
            <span>{task.title}</span>
            {' '}
            {/* TODO-START: afișează butonul corect în funcție de starea de selecție */}
            {/* TODO-END: afișează butonul corect în funcție de starea de selecție */}
          </li>
        )
      })}
    </ul>
  )
}

export default TaskList
