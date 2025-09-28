import { Activity } from "../types"

export type ActivityAction =
    { type: 'guardar-estado', payload: { newActivity: Activity } } |
    { type: 'setear-estado', payload: { id: Activity['id'] } } |
    { type: 'borrar-estado', payload: { id: Activity['id'] } } |
    { type: 'reiniciar-app' }

export type ActivityState = {
    activities: Activity[],
    activeID: Activity['id']
}

const ValorInicial = (): Activity[] => {
    const activities = localStorage.getItem('activities')
    return activities ? JSON.parse(activities) : []
}

export const initialState: ActivityState = {
    activities: ValorInicial(),
    activeID: ''
}

export const ActionReducer = (state: ActivityState = initialState, action: ActivityAction) => {
    if (action.type === 'guardar-estado') {

        let UpdateActivities: Activity[] = [] //* Se crea con la idea que se almacene diferentes valores de acuerdo a que suceda si state.activeID tenga algo (Editar) o si state.activeID no tenga algo o no exista (Nuevo Registro)

        if (state.activeID) {

            UpdateActivities = state.activities.map(activity => activity.id === state.activeID ? action.payload.newActivity : activity)

        } else {
            UpdateActivities = [...state.activities, action.payload.newActivity]
        }


        return {
            ...state,
            activities: UpdateActivities,
            activeID: ''
        }
    }

    if (action.type === 'setear-estado') {
        return {
            ...state,
            activeID: action.payload.id
        }
    }

    if (action.type === 'borrar-estado') {
        return {
            ...state,
            activities: state.activities.filter(activity => activity.id !== action.payload.id)
        }
    }
    if (action.type === 'reiniciar-app') {
        return {
            activities: [],
            activeID: ''
        }
    }

    return state
}