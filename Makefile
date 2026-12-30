.PHONY: init update status

init:
	git submodule update --init --recursive

update:
	git submodule sync --recursive
	git submodule update --init --remote --merge

status:
	git status --short
	git submodule status
	@git submodule foreach 'echo "=== $$name ($$(git branch --show-current)) ===" && git status --short'
