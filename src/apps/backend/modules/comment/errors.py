from modules.application.errors import AppError

class CommentNotFoundError(AppError):
    def __init__(self, comment_id: str):
        super().__init__(
            message=f"Comment with id {comment_id} not found.",
            code="COMMENT_NOT_FOUND",
            http_code=404
        )

class CommentBadRequestError(AppError):
    def __init__(self, message: str):
        super().__init__(
            message=message,
            code="COMMENT_BAD_REQUEST",
            http_code=400
        )