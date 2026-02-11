const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
    fetchParties: async () => {
        await delay(500);
        return [
            { id: 1, name: 'ABC Corporation', city: 'Mumbai', balance: 5000 },
            { id: 2, name: 'XYZ Traders', city: 'Delhi', balance: -1200 },
        ];
    },

    fetchItems: async () => {
        await delay(500);
        return [
            { id: 1, name: 'Laptop i7', category: 'Electronics', stock: 15, price: 45000 },
            { id: 2, name: 'Office Chair', category: 'Furniture', stock: 8, price: 3500 },
        ];
    },

    login: async (username, password) => {
        await delay(800);

        // Mock User Database
        const users = {
            'admin': { name: 'System Administrator', role: 'ADMIN', company: 'Apex Holdings Ltd.' },
            'hr': { name: 'Sarah HR Manager', role: 'HR_MANAGER', company: 'Apex Holdings Ltd.' },
            'finance': { name: 'David Finance Controller', role: 'FINANCE', company: 'Apex Holdings Ltd.' },
            'employee': { name: 'John Doe', role: 'EMPLOYEE', company: 'Apex Holdings Ltd.' }
        };

        // Simple check (accept any password for demo if username matches)
        const user = users[username.toLowerCase()];

        if (user) {
            return { success: true, user };
        }

        // Default fallback for legacy 'admin/admin'
        if (username === 'admin' && password === 'admin') {
            return { success: true, user: users['admin'] };
        }

        return { success: false, message: 'Invalid credentials. Try: admin, hr, finance, or employee' };
    }
};
