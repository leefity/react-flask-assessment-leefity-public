from dataclasses import asdict
from typing import Optional

from flask import jsonify, request
from flask.typing import ResponseReturnValue
from flask.views import MethodView

from modules.authentication.rest_api.access_auth_middleware import access_auth_middleware
from modules.comment.errors import CommentBadRequestError
from modules.comment.comment_service import CommentService
from modules.comment.types import (
    CreateCommentParams,
    UpdateCommentParams,
    DeleteCommentParams,
    GetCommentsParams
)

class CommentView(MethodView):
    @access_auth_middleware
    def post(self, account_id: str, task_id: str) -> ResponseReturnValue:
        request_data = request.get_json()
        if not request_data or not request_data.get("content"):
            raise CommentBadRequestError("Content is required")

        params = CreateCommentParams(
            account_id=account_id,
            task_id=task_id,
            content=request_data["content"]
        )
        comment = CommentService.create_comment(params=params)
        return jsonify(asdict(comment)), 201

    @access_auth_middleware
    def get(self, account_id: str, task_id: str) -> ResponseReturnValue:
        params = GetCommentsParams(account_id=account_id, task_id=task_id)
        comments = CommentService.get_comments(params=params)
        return jsonify([asdict(c) for c in comments]), 200

    @access_auth_middleware
    def put(self, account_id: str, comment_id: str) -> ResponseReturnValue:
        request_data = request.get_json()
        if not request_data or not request_data.get("content"):
            raise CommentBadRequestError("Content is required")

        params = UpdateCommentParams(
            account_id=account_id,
            comment_id=comment_id,
            content=request_data["content"]
        )
        comment = CommentService.update_comment(params=params)
        return jsonify(asdict(comment)), 200

    @access_auth_middleware
    def delete(self, account_id: str, comment_id: str) -> ResponseReturnValue:
        params = DeleteCommentParams(account_id=account_id, comment_id=comment_id)
        CommentService.delete_comment(params=params)
        return "", 204