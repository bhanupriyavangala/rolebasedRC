package models

type UserMeter struct {
	ID      uint `gorm:"primaryKey"`
	UserID  uint
	MeterID uint
}