.PHONY: install clean-install run build preview c-build c-push dcu dcd branch help
.DEFAULT_GOAL := help

# Dynamic version (default fallback)
IMG_VERSION ?= 0.0.1
IMAGE_TAG = aoap/aoap:aoap-webportal-$(IMG_VERSION)

install:
	@echo "Installing dependencies..."
	@npm install

clean-install:
	@echo "Cleaning and installing dependencies..."
	@rm -rf node_modules package-lock.json
	@npm install

run:
	@echo "Starting webportal..."
	@npm run dev

build:
	@echo "Building webportal..."
	@npm run build

preview:
	@echo "Previewing webportal..."
	@npm run start

c-build:
	@echo "Docker building webportal with tag $(IMAGE_TAG)..."
	@docker buildx build --platform linux/amd64 -t $(IMAGE_TAG) .

c-push:
	@echo "Docker pushing webportal with tag $(IMAGE_TAG)..."
	@docker push $(IMAGE_TAG)

dcu:
	@echo "Starting webportal in container..."
	@docker compose up -d

dcd:
	@echo "Stopping webportal in container..."
	@docker compose down

branch:
ifndef name
	$(error Usage: make branch name=feature/tej/my-feature)
endif
	@git checkout -b $(name)
	@echo "Switched to new branch '$(name)'"

help:
	@echo "Available targets:"
	@echo "  install           Install dependencies"
	@echo "  clean-install     Clean and install dependencies"
	@echo "  run               Run webportal"
	@echo "  build             Build webportal"
	@echo "  preview           Preview webportal"
	@echo "  c-build           Docker build webportal (IMG_VERSION=...)"
	@echo "  c-push            Docker push webportal (IMG_VERSION=...)"
	@echo "  dcu               Docker Compose up"
	@echo "  dcd               Docker Compose down"
	@echo "  branch            Create & switch to new branch (name=...)"
	@echo "  help              Show this help message"
