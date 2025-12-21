class CreateDataRequests < ActiveRecord::Migration[8.1]
  def change
    create_table :data_requests do |t|
      t.references :lead, null: false, foreign_key: true
      t.references :dataset, null: true, foreign_key: true
      t.jsonb :requirements_json, null: false, default: {}
      t.string :status, null: false, default: 'pending'

      t.timestamps
    end
  end
end
