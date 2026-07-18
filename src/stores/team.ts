import { defineStore } from 'pinia';
import { teamApi } from '@/api';

interface TeamMember {
  id: string;
  email: string;
  role: string;
  status: string;
  invitedAt: string;
  joinedAt: string | null;
}

interface TeamState {
  members: TeamMember[];
  loading: boolean;
  error: string | null;
}

export const useTeamStore = defineStore('team', {
  state: (): TeamState => ({
    members: [],
    loading: false,
    error: null,
  }),

  getters: {
    activeMembers: (state) => state.members.filter(m => m.status === 'active'),
    pendingMembers: (state) => state.members.filter(m => m.status === 'pending'),
  },

  actions: {
    async fetchMembers() {
      this.loading = true;
      try {
        const res = await teamApi.list();
        this.members = res.data.data;
      } catch (err: any) {
        this.error = err.response?.data?.error || 'Failed to fetch team members';
      } finally {
        this.loading = false;
      }
    },

    async invite(email: string, role: string) {
      try {
        const res = await teamApi.invite(email, role);
        this.members.push(res.data.data);
      } catch (err: any) {
        this.error = err.response?.data?.error || 'Failed to invite member';
        throw err;
      }
    },

    async removeMember(id: string) {
      try {
        await teamApi.remove(id);
        this.members = this.members.filter(m => m.id !== id);
      } catch (err: any) {
        this.error = err.response?.data?.error || 'Failed to remove member';
      }
    },

    async updateRole(id: string, role: string) {
      try {
        const res = await teamApi.updateRole(id, role);
        const idx = this.members.findIndex(m => m.id === id);
        if (idx !== -1) {
          this.members[idx] = res.data.data;
        }
      } catch (err: any) {
        this.error = err.response?.data?.error || 'Failed to update role';
      }
    },
  },
});
