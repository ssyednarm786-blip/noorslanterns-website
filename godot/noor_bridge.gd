extends Node
## Noor Bridge for Godot 4. Add it once per game:
##   Project > Project Settings > Globals > Autoload > this file, named NoorBridge.
## Then, when a quest is finished:   NoorBridge.complete_quest("first-trickle")
## The id must match a quest in the site's src/data/games.ts.
## On phones, on desktop and in the editor every call does nothing and is safe.

## The site paid Noor Gems. Use it to show a little celebration in the game.
signal gems_earned(quest_id: String, gems: int)

var _site: JavaScriptObject
var _listener: JavaScriptObject  # Must be kept, or the browser forgets the callback.


func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	if not OS.has_feature("web"):
		return
	_site = JavaScriptBridge.get_interface("NoorBridge")
	if _site != null:
		_listener = JavaScriptBridge.create_callback(_on_message)
		_site.onMessage(_listener)


func complete_quest(quest_id: String) -> void:
	if _site != null:
		_site.completeQuest(quest_id)


## The explorer's made-up name, such as "Kind Falcon". Empty outside the site.
func explorer_name() -> String:
	return str(_site.explorerName()) if _site != null else ""


func _on_message(args: Array) -> void:
	match str(args[0]):
		"reward":
			gems_earned.emit(str(args[1]), int(args[2]))
		"pause":
			get_tree().paused = bool(args[1])
