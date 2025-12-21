class PagesController < ApplicationController
  def home
  end

  def services
  end

  def datasets
    @datasets = Dataset.order(:name)
  end

  def how_it_works
  end

  def security
  end

  def pricing
  end

  def contact; end
end
