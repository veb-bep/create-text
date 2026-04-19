const elForm = document.querySelector('.form')
const elInput = document.querySelector('.input')
const elBox = document.querySelector('.box')

elForm.addEventListener('submit', e => {
    e.preventDefault()
    
    let son = elInput.value

    elBox.innerHTML = ""

    for(let i = 0; i < son; i++){
        let x = document.createElement('p')
        x.className = 'text'
        x.textContent = 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi officia doloribus inventore tenetur atque, quo reprehenderit id nihil itaque sed, magnam harum ipsum quae provident ex recusandae eum facere odio, quas ducimus doloremque accusamus nisi! Possimus nobis illo doloribus nulla!'
        elBox.append(x)
    }
})