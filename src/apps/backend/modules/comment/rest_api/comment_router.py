from flask import Blueprint
from modules.comment.rest_api.comment_view import CommentView

class CommentRouter:
    @staticmethod
    def create_route(blueprint: Blueprint) -> Blueprint:
        view = CommentView.as_view("comment_view")
        
        blueprint.add_url_rule(
            "/accounts/<string:account_id>/tasks/<string:task_id>/comments",
            view_func=view,
            methods=["GET", "POST"]
        )
        
        blueprint.add_url_rule(
            "/accounts/<string:account_id>/comments/<string:comment_id>",
            view_func=view,
            methods=["PUT", "DELETE"]
        )
        
        return blueprint