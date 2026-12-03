// LOAD EMPLOYEE DATA FROM THE JSON FILE
export async function loadEmployees() {

    // FETCH THE JSON FILE
    const response = await fetch('../../data/employees.json');
    
    // CONVERT THE RESPONSE INTO JSON
    const data = await response.json();

    // RETURN THE EMPLOYEE OBJECT
    return data.employees;
}