import React, { useState } from 'react'
// TODO-START: importă hook-urile Redux și acțiunea addTask
// TODO-END: importă hook-urile Redux și acțiunea addTask

function AddTaskForm() {
  // TODO-START: definește starea locală pentru titlu
  // TODO-END: definește starea locală pentru titlu

  // TODO-START: citește lista de task-uri din store
  // TODO-END: citește lista de task-uri din store

  // TODO-START: obține dispatch
  // TODO-END: obține dispatch

  // TODO-START: implementează logica de submit pentru formular
  // TODO-END: implementează logica de submit pentru formular

  return (
    <form onSubmit={handleSubmit}>
      {/* TODO-START: leagă input-ul de starea locală title */}
      {/* TODO-END: leagă input-ul de starea locală title */}

      <button type='submit'>
        Add task
      </button>
    </form>
  )
}

export default AddTaskForm
