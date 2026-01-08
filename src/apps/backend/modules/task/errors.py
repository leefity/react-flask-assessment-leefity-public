from modules.application.errors import AppError
from modules.task.types import TaskErrorCode


class TaskNotFoundError(AppError):
    def __init__(self, task_id: str) -> None:
        super().__init__(
            code=TaskErrorCode.NOT_FOUND,
            message=f"Task with id {task_id} not found."
        )


class TaskBadRequestError(AppError):
    def __init__(self, message: str) -> None:
        super().__init__(
            code=TaskErrorCode.BAD_REQUEST,
            message=message
        )
