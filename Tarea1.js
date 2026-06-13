  
  //Ejercicio 1
  const getJson= async ()=>{
    try {

        const response= await fetch('https://jsonplaceholder.typicode.com/users')
        if(!response.ok) return

        const data=await response.json()
        return data

    }catch(error){
        console.log(error)
    }
  }

  const data=await getJson()
    //console.log(data) 

   const userList=data.forEach(({name,email})=>{
    console.log(`Nombre:${name},Correo:${email}`)
    }) 

      //Ejercicio 2

    const consultarBasedeDatos=()=>{
        

        return new Promise((resolve,reject)=>{
            setTimeout(()=>{{
            const randNumb=Math.floor(Math.random()*100)+1
            console.log(randNumb)
            if(randNumb%2===0) resolve('Consulta exitosa')
            else reject('Error en la consulta')
            }},3000) 
            
        }
    )
    }

    const BasedeDatos=consultarBasedeDatos().then((response)=>{
        console.log(response)

    }).catch((error)=>{
        console.log(error)
    }) 

       //Ejercicio 3

    const ejecutarConsulta=async()=>{
        try{
            const consulta=await consultarBasedeDatos()
            console.log(consulta)
        }catch(error){
            console.log(error)
        }
    }

    ejecutarConsulta()

       //Ejercicio 4

       const productos = [ 
        { nombre: "Televisor", precio: 500, categoria: "Electrónica" }, 
        { nombre: "Silla", precio: 100, categoria: "Muebles" }, 
        { nombre: "Laptop", precio: 800, categoria: "Electrónica" }, 
        { nombre: "Mesa", precio: 200, categoria: "Muebles" }, 
        { nombre: "Auriculares", precio: 150, categoria: "Electrónica" } 
        ]

        const filtrarCategoria=productos.filter((producto)=>{
            if(producto.categoria==="Electrónica")
                return producto.categoria
        })

        const arregloNombre=filtrarCategoria.map((producto)=>{
            return producto.nombre      
        })

        const precioTotal=filtrarCategoria.reduce((total, producto)=>{
            return total+=producto.precio
        },0)

        console.log(filtrarCategoria)
        console.log(arregloNombre)
        console.log(precioTotal)

         //Ejercicio 5

         const Tareas=[]

         const agregarTarea=(descripcion)=>{
            const nuevaTarea={
                descripcion:descripcion,
                estado:false
            }
            Tareas.push({descripcion,estado:false})  
         }

         const marcarTareaComoCompletada=(descripcion)=>{
           const Busca= Tareas.find(Tareas=>Tareas.descripcion===descripcion)

           if(Busca) 
           {Busca.estado=true
            console.log("Tarea marcada como completa")
            }
           else
            console.log("Tarea no encontrada")
         }

        const listarTareasPendientes=()=>{
            
            const pendientes=Tareas.filter((tarea)=>{
                return tarea.estado===false
            })

            if(pendientes.length>0){
                console.log("Tareas pendientes:")
                pendientes.forEach((tarea)=>{
                    console.log(`- ${tarea.descripcion}`)
                })

            }else{
                console.log("No hay tareas pendientes")
            }
        }

        const listarTareasCompletas=()=>{
            
            const completas=Tareas.filter((tarea)=>{
                return tarea.estado===true
            })

            if(completas.length>0){
                console.log("Tareas Completadas:")
                completas.forEach((tarea)=>{
                    console.log(`- ${tarea.descripcion}`)
                })

            }else{
                console.log("No hay tareas completadas")
            }
        }

// Agregar tareas 
agregarTarea("Comprar leche")
agregarTarea("Llamar al médico")
agregarTarea("Estudiar JavaScript")
// Marcar tareas como completadas 
marcarTareaComoCompletada("Comprar leche") 
// Listar tareas 
listarTareasPendientes()
listarTareasCompletas()
