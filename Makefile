COMPOSE := docker compose

VERSION := $(shell sed -n "/function getPluginVersion/,/^    }/s/.*return '\([^']*\)'.*/\1/p" Plugin.php)
DIST := ModernKanboard-$(VERSION).zip

.PHONY: run down logs ps package

run:
	@ $(COMPOSE) up -d --force-recreate --wait

down:
	@ $(COMPOSE) down

logs:
	@ $(COMPOSE) logs -f

ps:
	@ $(COMPOSE) ps

package:
	git archive --format=zip --prefix=ModernKanboard/ -o $(DIST) HEAD \
		Plugin.php Template Assets LICENSE README.md