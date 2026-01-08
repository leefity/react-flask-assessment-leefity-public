from typing import List
from modules.comment.internal.store.comment_repository import CommentRepository
from modules.comment.internal.comment_util import CommentUtil
from modules.comment.types import GetCommentsParams, Comment

class CommentReader:
    @staticmethod
    def get_comments_by_task(params: GetCommentsParams) -> List[Comment]:
        query = {
            "task_id": params.task_id,
            "account_id": params.account_id,
            "active": True
        }
        cursor = CommentRepository.collection().find(query).sort("created_at", -1)
        
        return [CommentUtil.convert_comment_bson_to_comment(doc) for doc in cursor]