Rails.application.routes.draw do
  get "leads/new"
  root to: "pages#home"
  get "services", to: "pages#services"
  get "datasets", to: "pages#datasets"
  get "how-it-works", to: "pages#how_it_works"
  get "security", to: "pages#security"
  get "pricing", to: "pages#pricing"
  resources :leads, only: [:new, :create]
  get "contact", to: "leads#new"
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # Render dynamic PWA files from app/views/pwa/* (remember to link manifest in application.html.erb)
  # get "manifest" => "rails/pwa#manifest", as: :pwa_manifest
  # get "service-worker" => "rails/pwa#service_worker", as: :pwa_service_worker

  # Defines the root path route ("/")
  # root "posts#index"
end
