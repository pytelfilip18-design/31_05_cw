        const info = document.querySelector('.info')
        const select = document.querySelector('.select')
        const input = document.querySelector('#input')
        const container = document.querySelector('#container')
        const name_country = document.querySelector('#name_country')
        const populacja_country = document.querySelector('#populacja_country')
        const img_country = document.querySelector('#img_country')
        const powierzchnia_country = document.querySelector('#powierzchnia_country')
        const btn = document.querySelector('#back')
        
        async function get() {
            const country = input.value.trim().toLowerCase()
            if(country !== null && country != "") {
            try {
                container.innerHTML = ''
            
            const question = await fetch(`https://restcountries.com/v3.1/name/${country}`)
            
            if(question.ok) {
                const dane = await question.json()
                // const ile = dane.length
                const dobre =  dane.filter(el => {
                
                    const nazwa = (el.name.common).toLowerCase()
                    return nazwa.startsWith(country)
                
                })
                for(let i = 0;i <= (dobre.length - 1);i++) {
                    
                    container.innerHTML += `<div><p>${dobre[i].name.common}</p> <button class="send"> pokaż informacje </button></div>`
                    
                    
                    
                }
                console.log(dane)
                
            }else {
                container.textContent = 'Brak państw o podanej nazwie!'
            }
            
                          
            } catch (error) {
                console.log(error)
            }                
            }


        }
        input.addEventListener('input', get)
        document.addEventListener('click', event => {
            const target = event.target
            if(target.className == 'send') {
                async function get() {
                    const country = target.previousElementSibling.textContent
                    try {
                        const question = await fetch(`https://restcountries.com/v3.1/name/${country}`)
                        if(question.ok) {
                            const dane = await question.json()
                            console.log(dane)
                            info.classList.remove('none')
                            info.classList.add('active')
                            select.classList.add('none')
                            name_country.textContent = dane[0].name.official
                            img_country.setAttribute('src', dane[0].flags.png)
                            img_country.setAttribute('alt', dane[0].flags.alt)
                            populacja_country.textContent = `populacja kraju: ${dane[0].population}`
                            powierzchnia_country.textContent = `powierzchnia kraju: ${dane[0].area}`

                        }
                        
                        
                    } catch (error) {
                        console.log(error)
                    }
                }
            get()
            }
            if(target == btn) {
                    info.classList.add('none')
                    select.classList.remove('none')
                    info.classList.remove('active')
            }

        })