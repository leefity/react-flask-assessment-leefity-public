import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

import { Button, Input, H2, ParagraphMedium } from 'frontend/components';
import { ButtonType } from 'frontend/types/button';
import { TaskService } from 'frontend/services';
import { Task } from 'frontend/types/task';

const taskService = new TaskService();

const Dashboard: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const navigate = useNavigate();

  const loadTasks = async () => {
    setIsLoading(true);
    const resp = await taskService.getTasks();
    setIsLoading(false);
    if (resp.error) {
      if (resp.error.httpStatusCode === 401) {
        toast.error('Unauthorized. Please login again.');
        return;
      }
      toast.error(resp.error.message || 'Failed to load tasks');
      return;
    }
    // backend may return paginated object { items: Task[], page, size, total }
    const data: any = resp.data;
    if (Array.isArray(data)) {
      setTasks(data);
    } else if (data && Array.isArray(data.items)) {
      setTasks(data.items);
    } else {
      setTasks([]);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreate = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!title.trim()) {
      toast.error('Title is required');
      return;
    }
    setIsSubmitting(true);
    const resp = await taskService.createTask(title.trim(), description.trim());
    setIsSubmitting(false);
    if (resp.error) {
      toast.error(resp.error.message || 'Failed to create task');
      return;
    }
    toast.success('Task created');
    setTitle('');
    setDescription('');
    await loadTasks();
  };

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <H2>Dashboard</H2>

      <form onSubmit={handleCreate} className="mb-6 space-y-3">
        <Input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <Input
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <Button type={ButtonType.SUBMIT} isLoading={isSubmitting}>
          Create Task
        </Button>
      </form>

      <div>
        {isLoading ? (
          <div className="flex justify-center">
            <ParagraphMedium>Loading...</ParagraphMedium>
          </div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-12">
            <ParagraphMedium>
              No tasks yet. Create your first task.
            </ParagraphMedium>
          </div>
        ) : (
          <div className="space-y-3">
            {tasks.map((t) => (
              <div
                key={t.id}
                className="p-4 border rounded-lg hover:shadow cursor-pointer"
                onClick={() => navigate(`/tasks/${t.id}`)}
              >
                <div className="font-semibold">{t.title}</div>
                {t.description ? (
                  <div className="text-sm text-slate-600">{t.description}</div>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
