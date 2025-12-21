class Dataset < ApplicationRecord
  has_many :data_requests, dependent: :restrict_with_exception

  validates :name, presence: true
end
