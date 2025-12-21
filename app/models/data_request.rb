class DataRequest < ApplicationRecord
  belongs_to :lead
  belongs_to :dataset, optional: true

  enum :status, {
    pending: 'pending',
    scoping: 'scoping',
    processing: 'processing',
    delivered: 'delivered'
  }, default: 'pending'
end
