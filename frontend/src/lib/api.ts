const BASE_URL = 'http://localhost:5000';

const getToken = () => localStorage.getItem('token');

const headers = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${getToken()}`,
});

export const authAPI = {
  login: async (email: string, password: string) => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, motDePasse: password }),
    });
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || 'Email ou mot de passe incorrect');
    }
    return res.json();
  },

  register: async (data: {
    nom: string;
    prenom?: string;
    email: string;
    motDePasse: string;
    role?: string;
  }) => {
    const res = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || 'Erreur lors de l\'inscription');
    }
    return res.json();
  },
};

export const employeesAPI = {
  getAll: async () => {
    const res = await fetch(`${BASE_URL}/employees`, { headers: headers() });
    if (!res.ok) throw new Error('Erreur chargement');
    return res.json();
  },
};

export const salariesAPI = {
  getAll: async () => {
    const res = await fetch(`${BASE_URL}/salaries`, { headers: headers() });
    if (!res.ok) throw new Error('Erreur chargement');
    return res.json();
  },

  create: async (data: any) => {
    const res = await fetch(`${BASE_URL}/salaries`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Erreur création');
    return res.json();
  },
};

export const postesAPI = {
  getAll: async () => {
    const res = await fetch(`${BASE_URL}/postes`, { headers: headers() });
    if (!res.ok) throw new Error('Erreur chargement');
    return res.json();
  },

  create: async (data: { titre: string; description?: string; departement?: string }) => {
    const res = await fetch(`${BASE_URL}/postes`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Erreur création');
    return res.json();
  },

  update: async (id: number, data: any) => {
    const res = await fetch(`${BASE_URL}/postes/${id}`, {
      method: 'PATCH',
      headers: headers(),
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Erreur mise à jour');
    return res.json();
  },

  delete: async (id: number) => {
    const res = await fetch(`${BASE_URL}/postes/${id}`, {
      method: 'DELETE',
      headers: headers(),
    });
    if (!res.ok) throw new Error('Erreur suppression');
    return res.json();
  },
};

export const parcoursAPI = {
  getAll: async () => {
    const res = await fetch(`${BASE_URL}/parcours`, { headers: headers() });
    if (!res.ok) throw new Error('Erreur chargement');
    return res.json();
  },

  create: async (data: any) => {
    const res = await fetch(`${BASE_URL}/parcours`, {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Erreur création');
    return res.json();
  },

  updateStatut: async (id: number, statut: string) => {
    const res = await fetch(`${BASE_URL}/parcours/${id}/statut`, {
      method: 'PATCH',
      headers: headers(),
      body: JSON.stringify({ statut }),
    });
    if (!res.ok) throw new Error('Erreur mise à jour statut');
    return res.json();
  },
};