const { test, expect } = require('@playwright/test');
const persons = require('../testData/persons.json');

test('Verify all employees have skills', async () => {

    for (const employee of persons.persons) {

        console.log(`Checking Employee: ${employee.firstName}`);

        // Verify skill field exists
        expect(employee).toHaveProperty('skill');

        // Verify skill is not empty
        expect(employee.skill).toBeTruthy();

        console.log(`${employee.firstName} has skill: ${employee.skill}`);
    }

});