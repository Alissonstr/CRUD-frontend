import { useEffect, useState, useRef } from 'react'
import './style.css'
import Trash from '../../assets/trash.svg'
import api from '../../services/api'


function Home() {
  const [users, setUsers] = useState([])

  const inputName = useRef()
  const inputContact = useRef()
  const inputLab = useRef()
  const inputDay = useRef()
  const inputMore = useRef()

  async function getUsers(){
    const usersFromApi = await api.get('/reservas')

    setUsers(usersFromApi.data)
  }

  async function deleteUsers(id){
    await api.delete(`/reservas/${id}`)

    getUsers()
  }

  async function createUsers(){

    const value = inputDay.current.value
    const date = new Date(value)
    const formatted = date.toISOString()

    await api.post('/reservas', {
        name: inputName.current.value,
        contato: inputContact.current.value,
        laboratorio: inputLab.current.value,
        dia: formatted,
        adicionais: inputMore.current.value
    })
    getUsers()
  }

  useEffect(() => {
    getUsers()
  }, [])

  return (
    <div className='container'>
      <form>
          <h1>Resérva de salas</h1>
          <input placeholder="Nome" name="nome" type='text' ref={inputName}/>
          <input placeholder="contato" name="contato" type='text' ref={inputContact}/>
          <input placeholder="Laboratório" name="laboratório" type='text' ref={inputLab}/>
          <input name="dia" type='datetime-local' ref={inputDay}/>
          <input placeholder="Adicionais" name="adicionais" type='text' ref={inputMore}/>
          <button type='button' onClick={createUsers}>Cadastrar</button>
      </form>

      {users.map((user) => (
        <div key={user.id} className='card'>
          <div>
            <p>Nome: <span>{user.name}</span></p>
            <p>Contato: <span>{user.contato}</span></p>
            <p>Laboratório: <span>{user.laboratorio}</span></p>
            <p>Dia: <span>{user.dia}</span></p>
            <p>Adicionais: <span>{user.adicionais}</span></p>

          </div>
          <button onClick={() => deleteUsers(user.id)}>
            <img src={Trash} />
          </button>
        </div>
        ) )}
    </div>
  )
}

export default Home
