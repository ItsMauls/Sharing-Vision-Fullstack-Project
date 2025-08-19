.PHONY: run migrate-up migrate-down migrate-status fmt lint install-goose create-migration

run:
	go run ./cmd/app

install-goose:
	go install github.com/pressly/goose/v3/cmd/goose@latest

migrate-up:
	goose -dir migrations mysql "root:password@tcp(127.0.0.1:3306)/appdb?parseTime=true" up

migrate-down:
	goose -dir migrations mysql "root:password@tcp(127.0.0.1:3306)/appdb?parseTime=true" down

migrate-status:
	goose -dir migrations mysql "root:password@tcp(127.0.0.1:3306)/appdb?parseTime=true" status

create-migration:
	goose -dir migrations create $(name) sql

setup: install-goose create-db migrate-up

create-db:
	mysql -u root -ppassword -e "CREATE DATABASE IF NOT EXISTS appdb;"

fmt:
	go fmt ./...

lint:
	golangci-lint run