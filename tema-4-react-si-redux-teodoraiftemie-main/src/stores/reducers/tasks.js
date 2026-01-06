// TODO-START: importă tipul de acțiune ADD_TASK
// TODO-END: importă tipul de acțiune ADD_TASK

const initialState = {
  list: [
    { id: 1, title: 'Învață Redux' },
    { id: 2, title: 'Scrie tema la React' },
    { id: 3, title: 'Bea o cafea' }
  ]
}

export function tasksReducer(state = initialState, action) {
  switch (action.type) {
    // TODO-START: tratează acțiunea ADD_TASK în reducer-ul de task-uri
    // TODO-END: tratează acțiunea ADD_TASK în reducer-ul de task-uri

    default:
      return state
  }
}
