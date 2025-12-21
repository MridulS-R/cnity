class LeadsController < ApplicationController
  def new
    @lead = Lead.new
  end

  def create
    @lead = Lead.new(lead_params)
    if @lead.save
      redirect_to root_path, notice: 'Thanks! We will get back to you shortly.'
    else
      flash.now[:alert] = 'Please check the form.'
      render :new, status: :unprocessable_entity
    end
  end

  private
  def lead_params
    params.require(:lead).permit(:name, :email, :company, :message, :service_interest, :dataset_interest)
  end
end
