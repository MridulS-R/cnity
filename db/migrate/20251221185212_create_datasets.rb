class CreateDatasets < ActiveRecord::Migration[8.1]
  def change
    create_table :datasets do |t|
      t.string :name
      t.text :description
      t.string :coverage
      t.string :categories
      t.string :freshness
      t.jsonb :fields_json, null: false, default: {}

      t.timestamps
    end
  end
end
