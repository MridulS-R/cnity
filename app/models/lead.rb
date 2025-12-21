class Lead < ApplicationRecord
  has_many :data_requests, dependent: :nullify

  validates :name, :email, presence: true
end
