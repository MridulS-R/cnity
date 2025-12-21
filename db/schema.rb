# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2025_12_21_185213) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "pg_catalog.plpgsql"

  create_table "data_requests", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.bigint "dataset_id"
    t.bigint "lead_id", null: false
    t.jsonb "requirements_json", default: {}, null: false
    t.string "status", default: "pending", null: false
    t.datetime "updated_at", null: false
    t.index ["dataset_id"], name: "index_data_requests_on_dataset_id"
    t.index ["lead_id"], name: "index_data_requests_on_lead_id"
  end

  create_table "datasets", force: :cascade do |t|
    t.string "categories"
    t.string "coverage"
    t.datetime "created_at", null: false
    t.text "description"
    t.jsonb "fields_json", default: {}, null: false
    t.string "freshness"
    t.string "name"
    t.datetime "updated_at", null: false
  end

  create_table "leads", force: :cascade do |t|
    t.string "company"
    t.datetime "created_at", null: false
    t.string "dataset_interest"
    t.string "email"
    t.text "message"
    t.string "name"
    t.string "service_interest"
    t.datetime "updated_at", null: false
  end

  add_foreign_key "data_requests", "datasets"
  add_foreign_key "data_requests", "leads"
end
