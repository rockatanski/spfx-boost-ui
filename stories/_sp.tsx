import { mockSpfxContext } from '../.storybook/mocks/MockSpContext';
import { users } from '../.storybook/mocks/data';

export const ctx = mockSpfxContext;
export const demoUsers = users.map((u) => ({ id: String(u.Id), title: u.Title, email: u.Email, sip: u.Email, jobTitle: u.JobTitle, department: u.Department, picture: '' }));
