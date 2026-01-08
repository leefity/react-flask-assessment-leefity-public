from dataclasses import dataclass
from datetime import datetime
from typing import Optional

@dataclass
class Comment:
    id: str
    task_id: str
    account_id: str
    content: str
    created_at: datetime
    updated_at: datetime

@dataclass
class CreateCommentParams:
    account_id: str
    task_id: str
    content: str

@dataclass
class UpdateCommentParams:
    account_id: str
    comment_id: str
    content: str

@dataclass
class DeleteCommentParams:
    account_id: str
    comment_id: str
    
@dataclass
class GetCommentsParams:
    account_id: str
    task_id: str

@dataclass
class CommentDeletionResult:
    comment_id: str
    deleted_at: datetime
    success: bool