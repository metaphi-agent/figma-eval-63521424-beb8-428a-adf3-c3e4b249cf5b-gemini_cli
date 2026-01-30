import React from 'react';

const StatCard = ({ icon, count, label, color, delay }: { icon: string, count: string, label: string, color: string, delay: number }) => (
  <div 
    className="group flex items-center gap-6 p-8 rounded-[32px] bg-white border border-gray-50 shadow-[0_20px_48px_rgba(25,15,44,0.02)] hover:shadow-[0_24px_64px_rgba(25,15,44,0.06)] transition-all duration-300 hover:-translate-y-1"
    style={{ animationDelay: `${delay}ms` }}
  >
    <div 
        className="w-24 h-24 rounded-[36px] flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3" 
        style={{ backgroundColor: `${color}20` }}
    >
      <img src={icon} alt="" className="w-10 h-10" />
    </div>
    <div>
      <h3 className="font-poppins font-bold text-[48px] leading-tight text-dark mb-1">{count}</h3>
      <p className="font-nunito text-lg font-medium text-grey">{label}</p>
    </div>
  </div>
);

export const FunFacts: React.FC = () => {
  return (
    <section className="py-20 lg:-mt-20 relative z-20">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
           <StatCard 
             icon="./assets/icons/customer.svg" 
             count="10k" 
             label="Customer" 
             color="#6DEDB9"
             delay={0}
           />
           <StatCard 
             icon="./assets/icons/download.svg" 
             count="30k" 
             label="Total Download" 
             color="#FDCA40"
             delay={100}
           />
           <StatCard 
             icon="./assets/icons/user.svg" 
             count="15k+" 
             label="Active user" 
             color="#C06EF3"
             delay={200}
           />
        </div>
      </div>
    </section>
  );
};
