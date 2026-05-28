import React, { useState } from 'react'
import axios from 'axios'

import { IconField } from 'primereact/iconfield'
import { InputIcon } from 'primereact/inputicon'
import { InputText } from 'primereact/inputtext'

const App = () => {
  const [icone] = useState('earth-americas')
  const [termoBusca, setTermoBusca] = useState('')
  const [pais, setPais] = useState(null)

  const buscarPais = async () => {
    const resposta = await axios.get(`https://restcountries.com/v3.1/name/${termoBusca}`)
    setPais(resposta.data[0])
  }
  
  return (
    <div className='container mt-2'>
      <div className="row justify-content-center">
        <div className="col-12">
          <div className="card">
            <div className="card-body">
              <div 
                className="d-flex align-items-center border rounded mb-3 col-12"
                style={{height: '6rem'}}>
                  <i className={`fa-solid fa-4x fa-${icone}`}></i>
                  <p className="w-75 ms-3 text-center fs-5">
                    {
                      pais ? `${pais.name.common}` : `...`
                    }
                  </p>
              </div>
              <div>
                <div className='flex flex-column'>
                    <IconField iconPosition="left">
                        <InputIcon className="pi pi-search"></InputIcon>
                        <InputText placeholder="Search" className="w-100" onChange={(termo) => setTermoBusca(termo.target.value)} value={termoBusca}/>
                    </IconField>
                </div>
              </div>
              <button 
                onClick={buscarPais}
                className="btn btn-outline-primary w-100 mt-2">
                  Encontrar pais
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default App