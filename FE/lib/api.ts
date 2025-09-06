import axios from 'axios';

const API_BASE_URL = '/api';

export interface SpyCat {
  id: number;
  name: string;
  years_of_experience: number;
  breed: string;
  salary: number;
}

export interface CreateCatData {
  name: string;
  years_of_experience: number;
  breed: string;
  salary: number;
}

export interface UpdateCatData {
  salary: number;
}

class ApiService {
  private api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // Get all spy cats
  async getCats(): Promise<SpyCat[]> {
    try {
      const response = await this.api.get('/cats/');
      return response.data;
    } catch (error) {
      console.error('Error fetching cats:', error);
      throw new Error('Failed to fetch spy cats');
    }
  }

  // Get a specific cat by ID
  async getCat(id: number): Promise<SpyCat> {
    try {
      const response = await this.api.get(`/cats/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching cat:', error);
      throw new Error('Failed to fetch spy cat');
    }
  }

  // Create a new spy cat
  async createCat(catData: CreateCatData): Promise<SpyCat> {
    try {
      const response = await this.api.post('/cats/', catData);
      return response.data;
    } catch (error: any) {
      console.error('Error creating cat:', error);
      if (error.response?.data?.detail) {
        throw new Error(error.response.data.detail);
      }
      throw new Error('Failed to create spy cat');
    }
  }

  // Update cat salary
  async updateCatSalary(id: number, salary: number): Promise<SpyCat> {
    try {
      const response = await this.api.put(`/cats/${id}`, { salary });
      return response.data;
    } catch (error: any) {
      console.error('Error updating cat salary:', error);
      if (error.response?.data?.detail) {
        throw new Error(error.response.data.detail);
      }
      throw new Error('Failed to update cat salary');
    }
  }

  // Delete a spy cat
  async deleteCat(id: number): Promise<SpyCat> {
    try {
      const response = await this.api.delete(`/cats/${id}`);
      return response.data;
    } catch (error: any) {
      console.error('Error deleting cat:', error);
      if (error.response?.data?.detail) {
        throw new Error(error.response.data.detail);
      }
      throw new Error('Failed to delete spy cat');
    }
  }
}

export const apiService = new ApiService();
