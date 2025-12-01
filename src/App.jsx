import { useState } from 'react'
import styles from './App.module.css'

// import {enterValue} from './button.jsx'

function App() {
  const [value, setValue] = useState('')
  const [list , setList] = useState([])
  const [error, setError] = useState('')
  const [isValueVaild, setIsValueVaild] = useState(false)
  const date = new Date().toLocaleDateString('ru-RU', {
  day: 'numeric',
  month: 'numeric',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit'
})

    const onAddButtonClick = () =>{
      if (value !== '') {
        setList(updatedList => updatedList = [...list, { id: Date.now(), value}])
        setError('')
        setIsValueVaild(false)
        setValue('')
      } 
    }
  const onInputButtonClick = ()=>{
    const promptValue = prompt('Введите значение')
    if (promptValue.length <3) {
      setError('Введенное значение должно содержать минимум 3 символа')
      setIsValueVaild(false)
    } else {
      setValue(promptValue)
      setError('')
      setIsValueVaild(true)
    }
  }

  return (
    <div className={styles.app}>
    <h1 className ={styles.pageHeading}>Ввод значения</h1>
    <p className={styles.noMarginText}>
      Текущее значение <code>value</code>: "<output className={styles.currentValue}>{value }</output>"
    </p>
    {error !== '' ? <div className={styles.error}>{error}</div> : null}
    <div className={styles.buttonsContainer}>
      <button className={styles.button} onClick={onInputButtonClick}>Ввести новое</button>
      <button className={styles.button} disabled = {!isValueVaild} onClick={onAddButtonClick}>Добавить в список</button>
    </div>
    <div className={styles.listContainer}>
      <h2 className={styles.listHeading}>Список:</h2>
      {list == [] ? <p className={styles.noMarginText}>Нет добавленных элементов</p> : null}
      <ul className={styles.list}>
        {list.map(({id, value})=><li key={id} className={styles.listItem}>{date}: {value}</li>)}
      </ul>
    </div>
  </div>
  )
}

export default App
