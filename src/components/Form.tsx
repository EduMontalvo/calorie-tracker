import { useState, ChangeEvent, FormEvent, Dispatch, useEffect } from "react"
import { v4 as uuidv4 } from 'uuid'
import { categories } from "../data/categories"
import { Activity } from "../types"
import { ActivityAction, ActivityState } from "../reducers/activity-reducer"

type FormProps = {
    dispatch: Dispatch<ActivityAction>
    state:ActivityState
}

export default function Form({ dispatch ,state }: FormProps) {

    const initialState: Activity = {
        id: uuidv4(),
        category: 1,
        name: '',
        calories: 0
    }

    const [activity, setActivity] = useState<Activity>(initialState)
    //? Este useState maneja lo que se muestra en los campos del formulario , porque majena un arreglo con diferentes elementos y se encarga de resetear o setear esos valores a nuestra disposicion 

    useEffect(() => {
        if(state.activeID){
            const elementoAModificar = state.activities.filter(activityState => activityState.id === state.activeID )[0] //* Se coloca [0] porque solo queremos el primer elemento del arreglo que devolvera el filter , y como devolvera un arreglo de objetos se coloca [0]
            setActivity(elementoAModificar) //* ese es el motivo por elcual al mandar el elementoAModificar se setea en los campos del formulario
        }
    },[state.activeID])

    const handleChange = (e: ChangeEvent<HTMLSelectElement> | ChangeEvent<HTMLInputElement>) => {

        const isNumberField = ['calories', 'category'].includes(e.target.id)

        setActivity({
            ...activity,
            [e.target.id]: isNumberField ? +e.target.value : e.target.value
        })
    }

    const isValid = () => {
        const { name, calories } = activity
        return name.trim() !== '' && calories > 0
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        dispatch({ type: "guardar-estado", payload: { newActivity: activity } })

        // ? setActivity(initialState) En esta parte se podria dejar asi pero para seguirel tutorial lo cambiaremos , ahora este initialState cuando se vuelva a setear el uuidv4() se volvera a ejecutar creando un id nuevo.

        setActivity({
            ...initialState,
            id: uuidv4()
        })
    }

    return (
        <form className="space-y-5 bg-white shadow p-10 rounded-lg" onSubmit={handleSubmit}>
            <div className="grid grid-col-1 gap-3">
                <label htmlFor="category" className="font-bold">Categoria:</label>
                <select name="categoria" id='category' className="border border-slate-300 p-2 rounded-lg w-full bg-white" value={activity.category} onChange={handleChange}>
                    {categories.map(category =>
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    )}
                </select>
            </div>
            <div className="grid grid-col-1 gap-3">
                <label htmlFor="name" className="font-bold">Actividad:</label>
                <input type="text" id="name" className="border border-slate-300 p-2 rounded-lg" placeholder="Ej. Comida Jugo de Naranja, Ensalada, Ejercicio, Pesas, Bicicleta" value={activity.name} onChange={handleChange} />
            </div>
            <div className="grid grid-col-1 gap-3">
                <label htmlFor="calories" className="font-bold">Calorias:</label>
                <input type="number" id="calories" className="border border-slate-300 p-2 rounded-lg" placeholder="Ej. ej, 300 o 500" value={activity.calories} onChange={handleChange} />
            </div>
            <input type="submit" className="bg-gray-800 hover:bg-gray-900 w-full p-2 font-bold uppercase text-white cursor-pointer disabled:opacity-10" value='Guardar comida o Guardar Ejercicio' disabled={!isValid()} />
        </form>
    )
}
