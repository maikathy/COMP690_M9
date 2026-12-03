// IMPORT THE EMPLOYEE DATA MODULE
import { loadEmployees } from './modules/init.js'

// GET DOM ELEMENTS
let empTable    = document.querySelector('#employees')
let empCount    = document.querySelector('#empCount')

// BUILD THE EMPLOYEES TABLE WHEN THE PAGE LOADS
buildGrid()

// DELETE EMPLOYEE
empTable.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete')) {
        // CONFIRM THE DELETE
        if (confirm('Are you sure you want to delete this employee?')) {
            // GET THE SELECTED ROWINDEX FOR THE TR (PARENTNODE.PARENTNODE)
            let rowIndex = e.target.parentNode.parentNode.rowIndex
            // REMOVE EMPLOYEE FROM ARRAY
            empTable.deleteRow(rowIndex)
            // UPDATE EMPLOYEE COUNT
            empCount.value= `(${empTable.tBodies[0].rows.length})`
        }
    }
})

// BUILD THE EMPLOYEES GRID
async function buildGrid() {
        // LOAD EMPLOYEE DATA FROM MODULE
        let employees = await loadEmployees()
        //REMOVE THE EXISTING TBODY
        empTable.lastElementChild.remove()
        // REBUILD THE TBODY FROM SCRATCH
        let tbody = document.createElement('tbody')
        // LOOP THROUGH THE EMPLOYEE OBJECT
        for (let id in employees) {
            let employee = employees[id]
            tbody.innerHTML += `
                <tr>
                    <td>${employee.id}</td>
                    <td>${employee.name}</td>
                    <td>${employee.ext}</td>
                    <td><a href="mailto:${employee.email}">${employee.email}</a></td>
                    <td>${employee.department}</td>
                    <td><button class="btn btn-sm btn-danger delete">X</button></td>
                </tr>
            `;
        }
        // BIND THE TBODY TO THE EMPLOYEE TABLE
        empTable.appendChild(tbody);
        // UPDATE EMPLOYEE COUNT
        empCount.value = `(${Object.keys(employees).length})`
} 