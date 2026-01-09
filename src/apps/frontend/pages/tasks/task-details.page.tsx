import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import toast from 'react-hot-toast';

import { Button, Input, H2, ParagraphMedium } from 'frontend/components';
import { ButtonKind } from 'frontend/types/button';
import { TaskService } from 'frontend/services';
import { Comment } from 'frontend/types/comment';

const taskService = new TaskService();

const TaskDetailsPage: React.FC = () => {
  const { taskId } = useParams<{ taskId: string }>();
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [text, setText] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');

  const loadComments = async () => {
    if (!taskId) return;
    setIsLoading(true);
    const resp = await taskService.getComments(taskId);
    setIsLoading(false);
    if (resp.error) {
      if (resp.error.httpStatusCode === 401) {
        toast.error('Unauthorized. Please login again.');
        return;
      }
      toast.error(resp.error.message || 'Failed to load comments');
      return;
    }
    const data = resp.data || [];
    data.sort((a, b) => ((a.created_at || '') > (b.created_at || '') ? 1 : -1));
    setComments(data);
  };

  useEffect(() => {
    loadComments();
  }, [taskId]);

  const handleAdd = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!taskId) return;
    if (!text.trim()) {
      toast.error('Comment cannot be empty');
      return;
    }
    setIsSubmitting(true);
    const resp = await taskService.addComment(taskId, text.trim());
    setIsSubmitting(false);
    if (resp.error) {
      toast.error(resp.error.message || 'Failed to add comment');
      return;
    }
    setText('');
    await loadComments();
  };

  const startEdit = (c: Comment) => {
    setEditingId(c.id);
    setEditingText(c.content);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText('');
  };

  const saveEdit = async (commentId: string) => {
    if (!editingText.trim()) {
      toast.error('Comment cannot be empty');
      return;
    }
    setIsSubmitting(true);
    const resp = await taskService.updateComment(commentId, editingText.trim());
    setIsSubmitting(false);
    if (resp.error) {
      toast.error(resp.error.message || 'Failed to update comment');
      return;
    }
    cancelEdit();
    await loadComments();
  };

  const handleDelete = async (commentId: string) => {
    if (!confirm('Delete this comment?')) return;
    setIsSubmitting(true);
    const resp = await taskService.deleteComment(commentId);
    setIsSubmitting(false);
    if (resp.error) {
      toast.error(resp.error.message || 'Failed to delete comment');
      return;
    }
    await loadComments();
  };

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <H2>Task Details</H2>

      <form onSubmit={handleAdd} className="mb-6 space-y-3">
        <Input
          placeholder="Write a comment"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Button isLoading={isSubmitting} onClick={handleAdd}>
          Add Comment
        </Button>
      </form>

      <div>
        {isLoading ? (
          <ParagraphMedium>Loading comments...</ParagraphMedium>
        ) : comments.length === 0 ? (
          <ParagraphMedium>No comments yet.</ParagraphMedium>
        ) : (
          <div className="space-y-3">
            {comments.map((c) => (
              <div key={c.id} className="p-3 border rounded">
                {editingId === c.id ? (
                  <div className="space-y-2">
                    <Input
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                    />
                    <div className="flex gap-2">
                      <Button
                        isLoading={isSubmitting}
                        onClick={() => saveEdit(c.id)}
                      >
                        Save
                      </Button>
                      <Button kind={ButtonKind.TERTIARY} onClick={cancelEdit}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="text-sm">{c.content}</div>
                    <div className="text-xs text-slate-500">{c.created_at}</div>
                    <div className="mt-2 flex gap-2">
                      <Button kind={ButtonKind.TERTIARY} onClick={() => startEdit(c)}>
                        Edit
                      </Button>
                      <Button kind={ButtonKind.TERTIARY} onClick={() => handleDelete(c.id)}>
                        Delete
                      </Button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskDetailsPage;
