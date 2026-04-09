package models

import "time"

type Meter struct {
	ID                uint      `gorm:"primaryKey"`
	MeterNumber       string
	LastCommunication time.Time
	Consumption       float64
	IPAddress         string
}