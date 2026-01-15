const baseDeDatosCloud = [
    { nombre: "Amazon EC2", tipo: "IaaS", estado: "Activo", costo: 35.00 },
    { nombre: "Google Drive Enterprise", tipo: "SaaS", estado: "Activo", costo: 12.50 },
    { nombre: "Heroku App Server", tipo: "PaaS", estado: "Inactivo", costo: 0.00 },
    { nombre: "Azure Virtual Machines", tipo: "IaaS", estado: "Activo", costo: 40.00 }
];

const cargarServicios = () => {
    const contenedorServicios = document.getElementById('contenedor-servicios');
    contenedorServicios.innerHTML = "";

    baseDeDatosCloud.forEach(item => {
        let estadoClase;

        if (item.estado === "Activo") {
            estadoClase = "activo";
        } else {
            estadoClase = "inactivo";
        }

        contenedorServicios.innerHTML += `
            <div class="card"> 
                <h3>${item.nombre}</h3>
                <p class="tipo">${item.tipo}</p>
                <p class="${estadoClase}">${item.estado}</p>
                <p>Costo: $${item.costo}</p>
            </div>
        `;
    });
};
