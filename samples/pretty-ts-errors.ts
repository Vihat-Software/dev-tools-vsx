// Hover the underlined names.
interface Project {
    id: number;
    name: string;
    tags: string[];
    owner: { email: string };
    createdAt: Date;
}

const draft = { id: 1, name: 'Demo', tags: ['a'], owner: { email: 'a@b.dev' } };

export const project: Project = draft;
