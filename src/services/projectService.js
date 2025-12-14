import api from './api';

export const projectService = {
    getAllProjects: async() => {
        try {
            const response = await api.get('/projects');
            return response.data;
        } catch (error) {
            console.error('Error fetching projects:', error);
            throw error;
        }
    },

    getProjectById: async(id) => {
        try {
            const response = await api.get(`/projects/${id}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching project:', error);
            throw error;
        }
    },

    submitContact: async(formData) => {
        try {
            const response = await api.post('/contact', formData);
            return response.data;
        } catch (error) {
            console.error('Error submitting contact form:', error);
            throw error;
        }
    }
};