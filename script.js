document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('modal');
    const form = document.getElementById('ticketForm');
    const grid = document.getElementById('ticketsGrid');
    
    // Cargar desde LocalStorage
    let ticketsArray = JSON.parse(localStorage.getItem('biblioteca_tickets')) || [];

    function guardarYRefrescar() {
        localStorage.setItem('biblioteca_tickets', JSON.stringify(ticketsArray));
        renderizar();
    }

    function renderizar() {
        grid.innerHTML = '';
        let stats = { total: 0, Nuevo: 0, "En curso": 0, Resuelto: 0 };

        ticketsArray.forEach((ticket, index) => {
            const card = document.createElement('div');
            card.className = `ticket-card prio-${ticket.prioridad}`;
            
            // Clase de estado para el color de la etiqueta
            const estadoClase = ticket.estado.replace(/\s+/g, '-'); 
            
            card.innerHTML = `
                <h3>${ticket.titulo}</h3>
                <span class="status-tag tag-${estadoClase}">${ticket.estado}</span>
                <p style="font-size: 0.85rem; color: #4b5563; margin: 0;">Prioridad: <strong>${ticket.prioridad}</strong></p>
                <div class="card-actions">
                    <button class="btn-card" onclick="borrarTicket(${index})">Eliminar</button>
                    <button class="btn-card">Editar</button>
                </div>
            `;
            grid.appendChild(card);

            // Conteos
            stats.total++;
            stats[ticket.estado]++;
        });

        // Actualizar UI de contadores
        document.getElementById('count-total').innerText = stats.total;
        document.getElementById('reg-count').innerText = stats.total;
        document.getElementById('count-nuevos').innerText = stats.Nuevo;
        document.getElementById('count-curso').innerText = stats["En curso"];
        document.getElementById('count-resueltos').innerText = stats.Resuelto;
    }

    // Función global para el botón de la tarjeta
    window.borrarTicket = (i) => {
        if(confirm("¿Estás seguro de eliminar este ticket?")) {
            ticketsArray.splice(i, 1);
            guardarYRefrescar();
        }
    };

    // Modal Events
    document.getElementById('openModal').onclick = () => modal.style.display = 'flex';
    document.getElementById('closeX').onclick = document.getElementById('btnCancel').onclick = () => {
        modal.style.display = 'none';
        form.reset();
    };

    // Crear Ticket
    form.onsubmit = (e) => {
        e.preventDefault();
        const data = {
            titulo: document.getElementById('titulo').value,
            desc: document.getElementById('descripcion').value,
            prioridad: document.getElementById('prioridad').value,
            estado: document.getElementById('estado').value
        };
        ticketsArray.push(data);
        guardarYRefrescar();
        modal.style.display = 'none';
        form.reset();
    };

    // Limpiar todo
    document.getElementById('clearAll').onclick = () => {
        if(confirm("¡Cuidado! Se borrarán todos los tickets guardados.")) {
            ticketsArray = [];
            guardarYRefrescar();
        }
    };

    renderizar();
}); 

document.addEventListener('DOMContentLoaded', () => {
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});
