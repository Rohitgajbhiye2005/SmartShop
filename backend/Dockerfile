FROM golang:1.22-alpine AS builder
WORKDIR /app

RUN apk add --no-cache git
COPY go.mod go.sum ./
RUN go mod download
COPY . ./
RUN go build -o /smartshop-backend ./cmd/main.go

FROM alpine:3.18
RUN apk add --no-cache ca-certificates
COPY --from=builder /smartshop-backend /usr/local/bin/smartshop-backend
WORKDIR /app
EXPOSE 8080
CMD ["/usr/local/bin/smartshop-backend"]
