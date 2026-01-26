'use client';
import { useEffect, useState } from 'react';
import { AdminService } from '@/services/admin.service';
import { SponsorCampaign, CreateCampaignDto, CampaignType, SocialPlatform } from '@/types/admin';
import { Plus, X } from 'lucide-react';

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<SponsorCampaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const fetchCampaigns = async () => {
    try {
      const data = await AdminService.getCampaigns();
      setCampaigns(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Campaigns</h1>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          {showForm ? <X size={20} /> : <Plus size={20} />} 
          {showForm ? 'Cancel' : 'New Campaign'}
        </button>
      </div>

      {showForm && (
        <div className="mb-8 p-6 bg-white rounded-lg shadow border border-gray-200">
          <h2 className="text-lg font-semibold mb-4">Create New Campaign</h2>
          <CampaignForm onSuccess={() => {
            setShowForm(false);
            fetchCampaigns();
          }} />
        </div>
      )}

      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Platform</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Budget</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {campaigns.map((campaign) => (
                <tr key={campaign.id}>
                  <td className="px-6 py-4 whitespace-nowrap">{campaign.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{campaign.companyName}</td>
                   <td className="px-6 py-4 whitespace-nowrap uppercase">{campaign.platform}</td>
                  <td className="px-6 py-4 whitespace-nowrap uppercase">{campaign.campaignType}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{campaign.totalBudget} / {campaign.spentBudget}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      {campaign.status}
                    </span>
                  </td>
                </tr>
              ))}
              {campaigns.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-gray-500">No campaigns found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function CampaignForm({ onSuccess }: { onSuccess: () => void }) {
  const [formData, setFormData] = useState<Partial<CreateCampaignDto>>({
    name: '',
    companyName: '',
    description: '',
    companyLogoUrl: '',
    companyWebsite: '',
    campaignType: CampaignType.AWARENESS,
    platform: SocialPlatform.TWITTER,
    totalBudget: 1000,
    costPerAction: 0.1,
    rewardPointsPerAction: '100',
    targetAccounts: [],
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await AdminService.createCampaign(formData as CreateCampaignDto);
      onSuccess();
    } catch (error) {
      alert('Failed to create campaign');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Campaign Name</label>
          <input type="text" name="name" required value={formData.name} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Company Name</label>
          <input type="text" name="companyName" required value={formData.companyName} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Campaign Type</label>
          <select name="campaignType" value={formData.campaignType} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2">
            {Object.values(CampaignType).map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Platform</label>
          <select name="platform" value={formData.platform} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2">
            {Object.values(SocialPlatform).map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Total Budget ($)</label>
          <input type="number" name="totalBudget" required value={formData.totalBudget} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Cost Per Action ($)</label>
          <input type="number" step="0.01" name="costPerAction" required value={formData.costPerAction} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Reward Points</label>
          <input type="text" name="rewardPointsPerAction" required value={formData.rewardPointsPerAction} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2" />
        </div>
      </div>
       <div>
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea name="description" rows={3} value={formData.description} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2" />
        </div>
      
      <div className="flex justify-end">
        <button type="submit" disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50">
          {loading ? 'Creating...' : 'Create Campaign'}
        </button>
      </div>
    </form>
  )
}
