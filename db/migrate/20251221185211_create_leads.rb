class CreateLeads < ActiveRecord::Migration[8.1]
  def change
    create_table :leads do |t|
      t.string :name
      t.string :email
      t.string :company
      t.text :message
      t.string :service_interest
      t.string :dataset_interest

      t.timestamps
    end
  end
end
